import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "react-native";
import colors from "@/styles/colors";
import { Dropdown } from 'react-native-element-dropdown';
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



export default function HostingOptionScreen() {
  const { name } = useLocalSearchParams(); 

  const router = useRouter();

  const [selectedId, setSelectedId] = useState<number>(0);
  const [roundNumber, setRoundNumber] = useState<number>(0);

  const sendMessage = () => {
    const ws = new WebSocket("ws://10.0.0.158:8080"); //dont forget to change
    ws.onopen = () => {
      const hostDetails = {
        type: "host",
        hostName: name,
        game: (selectedId === 1) ? "WordOff" : "Tic Tac Toe",
        rounds: roundNumber,
      };

      ws.send(JSON.stringify(hostDetails));
      ws.close();
    };
  };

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
    if (id === selectedId) {
      return (<MaterialCommunityIcons name="checkbox-marked" size={50}/>);
    }
    else {
      return (<View style={{width: 50, height: 50}}></View>)
    }
  } 

  return (
    <View style={styles.parentContainer}>
      <View style={defaultStyles.iPhoneScreen}>
        <Vignette style={{ marginTop: -555 }} />
        <View style={[defaultStyles.container, {marginTop: -175}]}>
          <TouchableOpacity style={[defaultStyles.largeButton, {
            width: 90,
            height: 30,
            backgroundColor: "red",
            marginTop: 21,
            marginBottom: -1,
            borderWidth: 4,
            borderColor: "black"
          }]}
            onPress={() => {
              Alert.alert("Attention", "You are going back to the previous page. Confirmed?", [
                {text: "Cancel", style: "cancel",}, 
                {text: "Go back", style: "destructive", onPress: () => router.back()}
              ]);
              console.log("click0");
            }}>
            <Text style={{fontFamily: "bodytext"}}>Back</Text>
          </TouchableOpacity>
          <Text style={[styles.title, {fontFamily: "Courier New"}]}>Select Games</Text>
          <Image
            source={require("@/assets/images/menuscreensmall.png")}
            width={150}
            height={150}
            style={{ marginRight: 40, marginLeft: 40, marginBottom: 20 }}
          />
        </View>

        <View style={[defaultStyles.container, { flexDirection: "row" }]}>
          <View style={[defaultStyles.container, { backgroundColor: colors.pages.secondary, width: 40, height: 40 }]}>
            <MaterialCommunityIcons name="cogs" color="black" size={30} />
          </View>
          <Dropdown
            style={[defaultStyles.container, { width: 150, backgroundColor: colors.pages.secondary, height: 40 }]}
            data={options}
            maxHeight={200}
            placeholder="Select number of rounds"
            placeholderStyle={{ fontWeight: "bold", fontSize: 16, fontFamily: "Courier New" }}
            labelField="label"
            itemTextStyle={{ fontWeight: "bold", fontSize: 16, fontFamily: "Courier New" }}
            selectedTextStyle={{ fontWeight: "bold", fontSize: 24, textAlign: "center", fontFamily: "Courier New" }}
            iconStyle={{ backgroundColor: colors.pages.secondary }}
            containerStyle={{ backgroundColor: colors.pages.secondary }}
            valueField="value"
            value={roundNumber}
            onChange={(item: option) => { setRoundNumber(item.value); }}
          />
        </View>
        <FlatList data={gameoptions}
          style={{ width: 300, marginTop: 12 }}
          contentContainerStyle={defaultStyles.container}
          renderItem={({ item }) => (
            <View>
                <TouchableOpacity style={[defaultStyles.container, { width: 300, height: 160, backgroundColor: selectedId === item.id ? colors.pages.secondary : colors.pages.backgroundColor, flexDirection: "row", alignItems: "center", paddingBottom: 2, paddingRight: 15 }]} onPress={() => { setSelectedId(item.id) }}>
                  <View style={[defaultStyles.container, {height: 170, width: 100, paddingLeft: 50}]}>
                    {renderCheckBox(item.id)}
                  </View>
                  <View style={[defaultStyles.container, {height: 170, width: 250}]}>
                    <Image source={item.image} width={80} height={80}/>
                    <Text style={[styles.title, {fontSize: 30, fontFamily: "Courier New"}]}>{item.game}</Text>
                  </View>
                </TouchableOpacity>
              </View>
          )}
          scrollEnabled={false}
        />

        <TouchableOpacity
          style={[defaultStyles.largeButton, { backgroundColor: "black", width: 270, height: 42, marginBottom: 20 }]}
          activeOpacity={1}
          onPress={() => {
            router.push({ pathname: "/(gameoptions)/hostinggamelobby", params: { name, selectedId, roundNumber } });
            sendMessage();
          }}
          disabled={roundNumber === 0 && selectedId === 0}
        >
          <Text style={styles.signUpButtonText}>Start hosting game room</Text>
        </TouchableOpacity>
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
    fontSize: 15.5,
    color: "white",
    fontWeight: "bold",
    fontFamily: "bodytext"
  },

  title: {
    fontSize: 43,
    fontWeight: "bold",
    color: "black",
    marginTop: 4,
  },
});
