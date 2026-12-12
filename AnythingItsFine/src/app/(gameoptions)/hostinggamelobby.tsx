import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "react-native";
import colors from "@/styles/colors";
import Vignette from "@/components/Vignette";

type option = {
  label: string,
  value: number
};

type games = {
  game: string,
  id: number,
  image: ImageSourcePropType,
};

export default function HostingLobby() {
  const router = useRouter();

  const { name, selectedId, roundNumber } = useLocalSearchParams();

  const sendMessage = () => {
    const ws = new WebSocket("ws://10.0.0.158:8080"); //dont forget to change
    ws.onopen = () => {
      const startGameMsg = {
        type: "startGame",
        hostName: name,
      };
      ws.send(JSON.stringify(startGameMsg));
      ws.close();
    };
  };

  //got this idea from google when researching how to make a dropdown in react native:https://www.google.com/search?client=safari&rls=en&q=how+to+do+dropdowns+in+react+native&ie=UTF-8&oe=UTF-8&sec_src=docs
  const gameoptions: games[] = [
    { game: "WordOff", id: 1, image: require("@/assets/images/wordoff.png") },
    { game: "Tic Tac Toe", id: 2, image: require("@/assets/images/tictactoeicon.png") }
  ];

  const renderCheckBox = (id: number) => {
    if (id.toString() === selectedId) {
      return (<MaterialCommunityIcons name="checkbox-marked" size={50} />);
    }
    else {
      return (<View style={{ width: 50, height: 50 }}></View>)
    }
  }

  const gamePagePick = () => {
    if (selectedId === "1") {
      router.push({ pathname: "../(tabs)/wordle", params: { name, hostName: name, game: (selectedId === "1") ? "WordOff" : "Tic Tac Toe", rounds: roundNumber } });
    }
    else {
      router.push({ pathname: "../(tabs)/tictactoe", params: { name, selectedId, roundNumber } });
    }
    sendMessage();
  }

  return (
    <View style={styles.parentContainer}>
      <View style={[defaultStyles.iPhoneScreen, { paddingTop: 60 }]}>
        <Vignette style={{ marginTop: -600 }} />
        <Text style={[styles.title, { marginTop: -100 }]}>Selected Game</Text>
        <FlatList data={gameoptions}
          style={{ width: 320, marginTop: 20 }}
          contentContainerStyle={defaultStyles.container}
          renderItem={({ item }) => (
            <View>
              <View style={[defaultStyles.container, { width: 300, height: 170, backgroundColor: selectedId === item.id.toString() ? colors.pages.secondary : colors.pages.backgroundColor, flexDirection: "row", alignItems: "flex-start" }]}>
                <View style={[defaultStyles.container, { height: 170, width: 100, paddingLeft: 50 }]}>
                  {renderCheckBox(item.id)}
                </View>
                <View style={[defaultStyles.container, { height: 170, width: 250 }]}>
                  <Image source={item.image} width={80} height={80} />
                  <Text style={[styles.title, { fontSize: 30 }]}>{item.game}</Text>
                </View>
              </View>
            </View>
          )}
          scrollEnabled={false}
        />


        <Text style={[styles.title, { paddingBottom: 80, fontSize: 66 }]}>{roundNumber} {roundNumber === "1" ? "Round" : "Rounds"}</Text>


        <TouchableOpacity
          style={[defaultStyles.largeButton, { backgroundColor: "black", width: 270, height: 42, marginBottom: -140, marginTop: -50 }]}
          activeOpacity={1}
          onPress={gamePagePick}
        >
          <Text style={styles.signUpButtonText}>Start Game</Text>
        </TouchableOpacity>
        <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -540 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  signUpButtonText: {
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
    fontFamily: "bodytext"
  },

  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "black",
    marginTop: 4,
    fontFamily: "Courier New"
  },
});
