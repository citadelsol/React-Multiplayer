import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "react-native";
import colors from "@/styles/colors";
import { useEffect } from "react";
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

export default function JoiningLobby() {
  const router = useRouter();

  const { name, hostName, game, rounds } = useLocalSearchParams();
  console.log("MenuLobby parameters:", {
  name,
  hostName,
  game,
  rounds,
});

  useEffect(() => {
    const ws = new WebSocket("ws://10.0.0.158:8080"); //dont forget to change

    ws.onopen = () => console.log("Connected!");

    ws.onmessage = (event) => {
      console.log("received to go: " + event.data);
      console.log("Navigating with:", { name, hostName, game, rounds });

    
      router.push({ pathname: (game === "WordOff") ? "/(tabs)/wordle" : "/(tabs)/tictactoe", params: { name, hostName, game, rounds } });
    };

    ws.onerror = (error) => console.log(error);

    return () => ws.close();
  }, []);

  //got this idea from google when researching how to make a dropdown in react native:https://www.google.com/search?client=safari&rls=en&q=how+to+do+dropdowns+in+react+native&ie=UTF-8&oe=UTF-8&sec_src=docs
  const options: option[] = [
    { label: "1 round", value: 1 },
    { label: "2 rounds", value: 2 },
    { label: "3 rounds", value: 3 },
    { label: "4 rounds", value: 4 }
  ];
  const gameoptions: games[] = [
    { game: "WordOff", id: 1, image: require("@/assets/images/wordoff.png") },
    { game: "Tic Tac Toe", id: 2, image: require("@/assets/images/tictactoeicon.png") }
  ];
 
  const renderCheckBox = (id: number) => {

    if (id.toString() === (game === "WordOff" ? "1" : "2")) {

      return (<MaterialCommunityIcons name="checkbox-marked" size={50}/>);
    }
    else {
      return (<View style={{width: 50, height: 50}}></View>);
    }
  } 

  return (
    <View style={styles.parentContainer}>
      <View style={[defaultStyles.iPhoneScreen, { paddingTop: 60 }]}>
        <Vignette style={{ marginTop: -600 }}/>
        <Text style={[styles.title, { marginTop: -100 }]}>Selected Game</Text>
        <FlatList data={gameoptions}
          style={{ width: 320, marginTop: 20 }}
          contentContainerStyle={defaultStyles.container}
          renderItem={({ item }) => (
            <View>
                <View style={[defaultStyles.container, { width: 300, height: 170, backgroundColor: (game === "WordOff" ? "1" : "2") === item.id.toString() ? colors.pages.secondary : colors.pages.backgroundColor, flexDirection: "row", alignItems: "flex-start", marginBottom: 8 }]}>
                  <View style={[defaultStyles.container, {height: 170, width: 100, paddingLeft: 50}]}>
                    {renderCheckBox(item.id)}
                  </View>
                  <View style={[defaultStyles.container, {height: 170, width: 250}]}>
                    <Image source={item.image} width={80} height={80}/>
                    <Text style={[styles.title, {fontSize: 33}]}>{item.game}</Text>
                  </View>
                </View>
              </View>
          )}
        />

        <Text style={[styles.title, {marginTop: 0, fontSize: 66}]}>{rounds} {rounds === "1" ? "Round" : "Rounds"}</Text>

        <Text style={[styles.title, {paddingTop: 0, textAlign: "center", fontSize: 30, marginBottom: -140, marginTop: 0, marginLeft: "12%", marginRight: "20%", fontWeight: "bold"}]}>Waiting for Host to Start Game.......</Text>

        <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -550 }} />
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
