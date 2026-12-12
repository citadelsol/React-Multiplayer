import wordsBank from "@/assets/words.json";
import colors from "@/styles/colors";
import defaultStyles from "@/styles/defaultStyles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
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
import Vignette from "@/components/Vignette";
import { Modal } from "react-native";
import { Platform } from "react-native";
import { useRouter } from "expo-router";

const wordLength = 6;
const maxGuesses = 6;
const bank = wordsBank.possibleGuesses;

export default function WordOff() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [wordBank, setWordBank] = useState<string[]>(bank);
  const [answer, setAnswer] = useState<string>(() => {
    return bank[Math.floor(Math.random() * bank.length)].toLowerCase();
  });
  const [guess, setGuess] = useState<string>("");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [allColors, setAllColors] = useState<string[][]>([]);
  const [editable, setEditable] = useState<boolean>(true);
  const text = "";

  const { name, hostName, game, rounds } = useLocalSearchParams();

  console.log("WordOff parameters:", {
  name,
  hostName,
  game,
  rounds,
});

  const [startTime, setStartTime] = useState<number>(0);

  const sendMessage = (numGuesses: number, timeSpent: number) => {
    const ws = new WebSocket("ws://10.0.0.158:8080"); //dont forget to change
    ws.onopen = () => {
      const results = {
        type: "wordGameResults",
        playerName: name,
        hostName: hostName,
        guesses: numGuesses,
        time: timeSpent,
      };

      ws.send(JSON.stringify(results));

      console.log("Here are the results:", results);
    };
  };

  useEffect(() => {
    console.log(answer);
    setStartTime(Date.now());
  }, [answer]);
  useEffect(() => {
    const ws = new WebSocket("ws://10.0.0.158:8080");

    ws.onopen = () => console.log("Connected!");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

  console.log("Current round:", data.currentRoundNumber);
  console.log("Total rounds:", Number(rounds));
  console.log(
    "Game over condition:",
    data.currentRoundNumber > Number(rounds)
  );

      if (!data.results || data.results.length < 2) {
        console.log("Not enough results received yet.");
        return;
      }

      const player1 = data.results[data.results.length - 2];
      const player2 = data.results[data.results.length - 1];

      Alert.alert(
        "This round:\n" +
          player1.playerName +
          ": " +
          data.wins[player1.playerName] +
          "\n" +
          player2.playerName +
          ": " +
          data.wins[player2.playerName],
      );

      console.log("Current round:", data.currentRoundNumber);
      console.log("Rounds parameter:", rounds);
      console.log("Converted rounds:", Number(rounds));

      if (data.currentRoundNumber > Number(rounds)) {
        Alert.alert("Game over!");
        router.push({ pathname: "/(endscreens)/endscreen", params: { 
          firstPlayer: player1.playerName, 
          firstPlayerWins: data.wins[player1.playerName], 
          secondPlayer: player2.playerName,
          secondPlayerWins: data.wins[player2.playerName]
          } });
      } else {
        restartGame();
      }

      ws.close();
    };

    ws.onerror = (error) => console.log("WebSocket error:", error);

    return () => ws.close();
  }, []);

  function getRowColors(currentGuess: string) {
    const rowColors: string[] = [];
    //used .split to check each individual letters for the color scheme
    const answerLetters = answer.split("");
    const guessLetters = currentGuess.split("");

    //default all boxes in the color gray
    for (let i = 0; i < wordLength; i++) {
      rowColors[i] = "gray";
    }

    //checks users guess individual letters and makes them green if in the correct spot of the word
    for (let i = 0; i < wordLength; i++) {
      if (guessLetters[i] === answerLetters[i]) {
        rowColors[i] = "green";
        answerLetters[i] = "";
      }
    }

    //if in the word but not in the correct spot, defaults boxes color as yellow
    for (let i = 0; i < wordLength; i++) {
      if (rowColors[i] !== "green") {
        const foundIndex = answerLetters.indexOf(guessLetters[i]);
        if (foundIndex !== -1) {
          rowColors[i] = "#EAB308";
          answerLetters[foundIndex] = "";
        }
      }
    }

    return rowColors;
  }

  function handleSubmit() {
    if (!editable) {
      alert("Game is over! Press Restart to play again.");
    }
    else if (bank.indexOf(guess) === -1 || guess.trim().length < wordLength) {
      alert("Sorry, try again, your guess must be a valid word.");
    }
    else {
      const currentGuess = guess.trim().toLowerCase();
      //learned from chatGPT i could just use ... instead of push to combine arrays
      const newGuesses = [...guesses, currentGuess];
      const newColors = [...allColors, getRowColors(currentGuess)];

      setGuesses(newGuesses);
      setAllColors(newColors);
      setGuess("");

      if (currentGuess === answer) {
  setEditable(false);
  sendMessage(newGuesses.length, Date.now() - startTime);
} else if (newGuesses.length >= maxGuesses) {
  setEditable(false);
  sendMessage(10, Date.now() - startTime);
}
    }
  }

  function restartGame() {
    setGuess("");
    setGuesses([]);
    setAllColors([]);
    setEditable(true);
    setAnswer(
      wordBank[Math.floor(Math.random() * wordBank.length)].toLowerCase()
    );
  }

  //used chat to really help me understand how to render these type of rows while making the color scheme function aswell: https://chatgpt.com/s/t_6b10481c78148191b69faeee2b4db864
  function renderRow(rowIndex: number) {
    const letters = [];

    for (let i = 0; i < wordLength; i++) {
      let letter = "";
      let color = "black";
      if (rowIndex < guesses.length) {
        letter = guesses[rowIndex][i] ? guesses[rowIndex][i].toUpperCase() : "";
        color = allColors[rowIndex][i];
      }
      else if (rowIndex === guesses.length && editable) {
        letter = guess[i] ? guess[i].toUpperCase() : "";
        if (letter !== "") {
          color = "#2C221E";
        }
        else {
          color = "#141210";
        }
      }
      else {
        letter = "";
        color = "#141210";
      }
      letters.push(
        <View key={i} style={[styles.trueGrid, { backgroundColor: color }]}>
          <Text style={styles.letterText}>{letter}</Text>
        </View>,
      );
    }

    return (
      <View key={rowIndex} style={styles.gridRow}>
        {letters}
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.parentContainer} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
      <View style={defaultStyles.iPhoneScreen}>
        <Vignette style={{ marginTop: -630 }} />
        <View style={[styles.topBar, { marginTop: -150, marginBottom: -160 }]}>
          <TouchableOpacity style={styles.chat} onPress={() => { setModalVisible(!modalVisible) }}>
            <MaterialCommunityIcons name="chat" size={25} color="#2C221E" />
            <Text style={styles.chatText}>Chat</Text>
          </TouchableOpacity>
          <Modal visible={modalVisible} transparent={true} onRequestClose={() => setModalVisible(!modalVisible)} animationType="slide">
            <KeyboardAvoidingView style={{ justifyContent: "center", alignItems: "center", marginTop: 150 }} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
              <View style={{ width: 300, height: 500, backgroundColor: colors.pages.secondary, justifyContent: "flex-start", alignItems: "center", borderRadius: 28, borderWidth: 4, borderColor: colors.pages.buttonBackground, overflow: "hidden"}}>
                <TouchableOpacity style={[defaultStyles.largeButton, {marginTop: 15, width: 120, backgroundColor: colors.pages.buttonBackground, borderRadius: 28}]} onPress={() => { setModalVisible(!modalVisible) }}>
                  <Text style={{color: colors.text.darktheme, fontSize: 15, fontFamily: "bodytext"}} >Close chat</Text>
                </TouchableOpacity>
                <View style={{width: 300, height: 380, backgroundColor: "black", padding: 10}}>
                  <Text style={{color: colors.text.darktheme, fontFamily: "Courier New"}}>{text}</Text>
                </View>
                <View style={{width: 300, height: 60, backgroundColor: colors.pages.backgroundColor, justifyContent: "flex-start", alignItems: "center", flexDirection: "row", paddingBottom: 6}}>
                  <TextInput style={[defaultStyles.textFields, {width: 235, marginLeft: 15, textAlign: "left", paddingLeft: 5}]} placeholder="Send a message"/>
                  <TouchableOpacity style={[defaultStyles.largeButton, {width: 40}]}>
                    <MaterialCommunityIcons name="send" size={20}/>
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </Modal>

          <View style={styles.headerContainer}>
            <Image
              source={require("@/assets/images/wordoffxl.png")}
              width={100}
              height={100}
            />
            <Text style={[styles.mainTitle, { marginTop: 10, marginBottom: 10, fontFamily: "Courier New", }]}>WordOff</Text>
          </View>

          <View style={styles.gridContainer}>
            {renderRow(0)}
            {renderRow(1)}
            {renderRow(2)}
            {renderRow(3)}
            {renderRow(4)}
            {renderRow(5)}
          </View>

          <View style={styles.controlContainer}>
            <TextInput
              placeholder="Guess Word"
              placeholderTextColor="#88753d"
              style={defaultStyles.textFields}
              maxLength={wordLength}
              value={guess}
              onChangeText={setGuess}
              onSubmitEditing={handleSubmit}
              editable={editable}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.buttonsR}>
            <TouchableOpacity
              style={[defaultStyles.largeButton, { backgroundColor: colors.pages.buttonBackground, marginTop: -1, width: 250 }]}
              onPress={handleSubmit}
            >
              <Text style={styles.actionButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -640 }} />
      </View>
    </KeyboardAvoidingView>
    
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

  topBar: {
    width: "100%",
    alignItems: "center",
  },

  chat: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.pages.chat,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C5A43F",
  },

  chatText: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.pages.buttonBackground,
    marginLeft: 3,
    fontFamily: "Courier New"
  },

  headerContainer: {
    marginTop: 15,
    alignItems: "center",
  },

  mainTitle: {
    fontSize: 50,
    fontWeight: "bold",
    color: colors.pages.buttonBackground,
    marginTop: -5,
  },

  gridContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  gridRow: {
    flexDirection: "row",
    marginBottom: 6,
  },

  trueGrid: {
    width: 46,
    height: 46,
    borderWidth: 2,
    borderColor: "#2C221E",
    borderRadius: 5,
    marginHorizontal: 3,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },

  letterText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 30,
    textAlign: "center",
    fontFamily: "Courier New"
  },

  controlContainer: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  buttonsR: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  actionButton: {
    flex: 1,
    height: 32,
    marginHorizontal: 3,
    backgroundColor: colors.pages.buttonBackground,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  actionButtonText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "bodytext"
  },
});
