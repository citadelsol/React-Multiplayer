import colors from "@/styles/colors";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useEffect, useRef, useState } from "react";
import { Image, KeyboardAvoidingView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import defaultStyles from "@/styles/defaultStyles";
import { Modal } from "react-native";
import { TextInput } from "react-native";
import Vignette from "@/components/Vignette";
import { Platform } from "react-native";
import { useLocalSearchParams } from "expo-router";

const emptyBoard = ["", "", "", "", "", "", "", "", ""];

export default function TicTacToe() {
  const [board, setBoard] = useState<string[]>(emptyBoard);
  const [turn, setTurn] = useState<string>("X");
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const text = "";

  const { name, hostName } = useLocalSearchParams();

  const wsRef = useRef<WebSocket | null>(null); //https://react.dev/reference/react/useRef like pointers!

  const plrSymbol = (name === hostName) ? "X" : "O"

  useEffect(() => {
    const ws = new WebSocket("ws://10.0.0.158:8080");

    wsRef.current = ws;

    ws.onopen = () => {
      console.log("Connected");

      ws.send(JSON.stringify({
        type: "ticTacToeConnect",
        hostName: hostName
      }));
    };

    ws.onmessage = (event) => {

      if (JSON.parse(event.data).type === "ticTacToeUpdate")
      {
        const gameState = JSON.parse(event.data).ticTacToe;

        setBoard(gameState.board);
        setTurn(gameState.turn);
        setWinner(gameState.winner);
        setIsDraw(gameState.isDraw);
      }
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, []);

  //used chatGPT to figure out how to handle 1 square press: https://chatgpt.com/s/t_6acc2a9c571c819190c772bf563500da
  //(later modified for multiplayer)
  function handlePress(index: number) {
    if (board[index] !== "" || winner || isDraw) 
      return;

    if (turn !== plrSymbol)
      return;

    const ws = wsRef.current; //has to be the same, tried it no
    
    if (ws != null && ws.readyState == WebSocket.OPEN)
    {
      ws.send(JSON.stringify({
        type: "ticTacToeMove",
        hostName: hostName,
        playerName: name,
        index: index
      }));
    }
  }

  //used chatGPT to help me with drawing the square: https://chatgpt.com/s/t_6acc2bef52e8819185e049b3bf3ae74e
  function renderSquare(index: number) {
    return (
      <TouchableOpacity
      key={index}
        style={styles.square}
        onPress={() => handlePress(index)}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.squareText,
            { color: board[index] === "X" ? colors.ttt.x : colors.ttt.o },
          ]}
        >
          {board[index]}
        </Text>
      </TouchableOpacity>
    );
  }

  function getStatusMessage() {
    let message = "";

    if (winner != null) {
      return winner + " wins!";
   
    if (isDraw)
    {
      return "It's a tie!";
    }

    if (turn === plrSymbol)
    {
      return "Your turn (" + plrSymbol + ")";
    }

    return "Opponent's turn (" + turn + ")";
  }

  return (
    <View style={styles.parentContainer}>
      <View style={defaultStyles.iPhoneScreen}>
        <Vignette style={{ marginTop: -440 }} />
        <View style={[styles.headerContainer, {marginTop : -160}]}>
          <TouchableOpacity style={[styles.chat, {marginBottom: 6}]} onPress={() => { setModalVisible(!modalVisible) }}>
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

          <View style={styles.logoBox}>
            <Image
              source={require("@/assets/images/tictactoeiconxl.png")}
              width={330}
              height={330}
            />
          </View>
          <Text style={styles.mainTitle}>Tic Tac Toe</Text>
          <Text style={styles.turnIndicator}>{getStatusMessage()}</Text>
        </View>

        <View style={styles.boardContainer}>
          <View style={styles.row}>
            {renderSquare(0)}
            {renderSquare(1)}
            {renderSquare(2)}
          </View>

          <View style={styles.row}>
            {renderSquare(3)}
            {renderSquare(4)}
            {renderSquare(5)}
          </View>

          <View style={styles.row}>
            {renderSquare(6)}
            {renderSquare(7)}
            {renderSquare(8)}
          </View>
        </View>

        <TouchableOpacity
          style={[defaultStyles.largeButton, {backgroundColor: colors.pages.buttonBackground, marginBottom: -150}]}
          onPress={() => {
            setBoard(emptyBoard);
            setTurn("X");
          }}
        >
          <Text style={styles.resetButtonText}>New Game</Text>
        </TouchableOpacity>
        <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -440 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  parentContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },

  topBar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  topBarText: {
    fontSize: 14,
    color: colors.pages.buttonBackground,
    fontWeight: "bold",
    marginRight: 4,
  },

  headerContainer: {
    alignItems: "center",
  },

  logoBox: {
    padding: 1,
  },

  mainTitle: {
    fontSize: 40,
    fontWeight: "bold",
    color: colors.pages.buttonBackground,
    textAlign: "center",
    fontFamily: "Courier New"
  },

  turnIndicator: {
    fontSize: 22,
    color: colors.pages.buttonBackground,
    marginTop: 2,
    fontWeight: "500",
    fontFamily: "Courier New",
    padding: 4
  },

  boardContainer: {
    backgroundColor: colors.pages.buttonBackground,
    borderRadius: 8,
    padding: 4,
    width: 275,
    height: 275,
    justifyContent: "space-evenly",
    alignItems: "center"
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },

  square: {
    backgroundColor: colors.pages.backgroundColor,
    margin: 5,
    borderRadius: 2,
    justifyContent: "center",
    alignItems: "center",
    width: 77, 
    height: 77
  },

  squareText: {
    fontSize: 32,
    fontWeight: "bold",
  },

  resetButton: {
    backgroundColor: colors.pages.buttonBackground,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
  },

  resetButtonText: {
    color: colors.pages.backgroundColor,
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "bodytext"
  },
});
}