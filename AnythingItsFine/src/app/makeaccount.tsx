import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Alert } from "react-native";
import colors from "@/styles/colors";
import { appendJsonDataUser } from "@/data/userWritingProgram";
import { User } from "@/context/UsersContext";
import { useEffect } from "react";
import { getJsonData } from "@/data/userWritingProgram";
import { users } from "@/data/userWritingProgram";
import Vignette from "@/components/Vignette";
import { Platform } from "react-native";

export default function MakeAccountScreen() {
  const router = useRouter();
  const [newName, setNewName] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [users, setUsers] = useState<users[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      const users = await getJsonData();
      setUsers(users);
    };

    loadUsers();
    console.log(users);
  }, []);

  const createAccount = async () => {
    if (newName.trim() != "" && newPassword.trim() != "") {
      var noOverlaps = true;
      for (let i = 0; i < users.length; i++) {
        if (newName == users[i].username) {
          noOverlaps = false;
        }
      }
      if (noOverlaps) {
        setNewName(newName);
        const temp: User = { username: newName, password: newPassword };
        const userList = await appendJsonDataUser(temp);
        console.log(userList);
        console.log("account created");
        Alert.alert("Attention", "Your account has been created", [{ text: "OK", onPress: () => router.push("/") }]);
      } else {
        Alert.alert("Attention", "Account already exists", [{ text: "OK", onPress: () => router.push("/") }])
      }
    } else alert("Please enter your name and password");
  };
  return (
    <KeyboardAvoidingView style={styles.parentContainer} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
      <View style={styles.iPhoneScreen}>
        <Vignette style={{ marginTop: -550 }} />
        <View style={[defaultStyles.container, { marginTop: -110 }]}>
          <TouchableOpacity style={[defaultStyles.largeButton, {
            width: 90,
            height: 30,
            backgroundColor: "red",
            marginTop: 10,
            marginBottom: -10
          }]}
            onPress={() => {
              Alert.alert("Attention", "You are going back to the previous page. Confirmed?", [
                { text: "Cancel", style: "cancel", },
                { text: "Go back", style: "destructive", onPress: () => router.back() }
              ]);
              console.log("click0");
            }}>
            <Text style={{ fontFamily: "bodytext" }}>Back</Text>
          </TouchableOpacity>
          <View style={styles.logo}>
            <Image
              source={require("@/assets/images/homepageicon.png")}
              width={350}
              height={350}
            />
            <Text style={[styles.title, {marginTop: -10}]}>honeyImGaming</Text>
            <TextInput
              style={defaultStyles.textFields}
              placeholder="Username"
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              style={defaultStyles.textFields}
              placeholder="Password"
              value={newPassword}
              onChangeText={setNewPassword}
            />

            <TouchableOpacity
              style={[defaultStyles.largeButton, { backgroundColor: colors.text.darktheme }]}
              activeOpacity={1}
              onPress={() => {
                createAccount();
              }}
            >
              <MaterialCommunityIcons name="login" size={24} color="black" />
              <Text style={[styles.loginButtonText, {fontFamily: "bodytext"}]}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Vignette style={{marginTop: -105, transform: [{rotate: "180deg"}]}}/>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  loginButtonText: {
    fontSize: 14,
    color: "black",
    fontWeight: "bold",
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
    justifyContent: "flex-start",
    alignItems: "center",
    overflow: "hidden",
  },

  title: {
    fontSize: 55,
    fontWeight: "bold",
    color: "black",
    marginTop: 8,
    fontFamily: "titlehex",
    textAlign: "center"
  },

  logo: {
    alignItems: "center",
  },
});
