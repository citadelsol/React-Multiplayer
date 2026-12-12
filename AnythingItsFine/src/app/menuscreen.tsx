import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useUsers } from "../context/UsersContext";
import colors from "@/styles/colors";
import Vignette from "@/components/Vignette";
import { Platform } from "react-native";

export default function MenuScreen() {
  const { name } = useLocalSearchParams();

  const router = useRouter();
  const [hostName, setHostName] = useState<string>("");

  const [received, setReceived] = useState<string>("");

  const sendMessage = (): Promise<any> => {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket("ws://10.0.0.158:8080");

      ws.onopen = () => {
        const joinMsg = {
          type: "join",
          hostName: hostName,
          playerName: name,
        };
        console.log("Sending:", joinMsg);
        ws.send(JSON.stringify(joinMsg));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log("Received:", data);
          setReceived(event.data);
          ws.close();
          resolve(data);
        }
        catch (error) {
          ws.close();
          reject(error);
        }
      };

      ws.onerror = (error) => {
        ws.close();
        reject(error);
      };
    });
  };

  const createConnection = async () => {
    try {
      if (hostName.trim() === "") {
        Alert.alert("Error", "Please enter a host name.");
        return;
      }
      const data = await sendMessage();
      router.push({
        pathname: "/(gameoptions)/joininggamelobby",
        params: {
          name,
          hostName,
          game: data.game,
          rounds: String(data.rounds),
        },
      });
    } catch (error) {
      Alert.alert("Connection Error", "Could not join the game.");
      console.log(error);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.parentContainer} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
      <View style={styles.iPhoneScreen}>
        <Vignette style={{ marginTop: -755 }} />
        <View style={[defaultStyles.container, { marginTop: 85 }]}>
          <View style={[styles.bottomContainer, { marginTop: -200 }]}>
            <TouchableOpacity style={[defaultStyles.largeButton, {
              width: 90,
              height: 30,
              backgroundColor: "red",
              marginBottom: 15
            }]}
              onPress={() => {
                router.push("/");
                console.log("click0");
              }}>
              <Text style={{ fontFamily: "bodytext" }}>Log out</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.container, {}]}>
            <Text style={styles.title}>Join Game</Text>
            <TextInput
              style={[defaultStyles.textFields, { marginBottom: 5 }]}
              placeholder="Host name"
              value={hostName}
              onChangeText={setHostName}
            />
            <TouchableOpacity
              style={[
                defaultStyles.largeButton,
                { backgroundColor: "white", marginBottom: 20 },
              ]}
              activeOpacity={1}
              onPress={createConnection}
            >
              <Text style={styles.loginButtonText}>Join game</Text>
            </TouchableOpacity>

            <Text style={[styles.title, { marginBottom: -9 }]}>Host Game</Text>
            <TouchableOpacity
              style={[defaultStyles.largeButton, { backgroundColor: "black" }]}
              activeOpacity={1}
              onPress={() => {
                console.log("click1");
                router.push({
                  pathname: "/(gameoptions)/hostinggameoption",
                  params: { name },
                });
              }}
            >
              <Text style={styles.signUpButtonText}>Host game</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Image
              source={require("@/assets/images/menuscreen.png")}
              width={200}
              height={200}
              style={{ margin: 20, marginBottom: -130, marginTop: -5 }}
            />
          </View>
        </View>
        <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -770 }} />
        </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  bottomContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  parentContainer: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  iPhoneScreen: {
    backgroundColor: colors.pages.backgroundColor,
    width: 371,
    height: 781,
    borderRadius: 41.5,
    borderColor: "black",
    borderWidth: 9,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  loginButtonText: {
    fontSize: 17,
    color: "black",
    fontWeight: "bold",
    fontFamily: "bodytext"
  },

  signUpButtonText: {
    fontSize: 17,
    color: "white",
    fontWeight: "bold",
    fontFamily: "bodytext"
  },

  title: {
    fontSize: 55,
    fontWeight: "bold",
    color: "black",
    marginTop: 4,
    fontFamily: "Courier New"
  },
});
