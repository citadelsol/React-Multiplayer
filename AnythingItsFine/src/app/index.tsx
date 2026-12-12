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
import colors from "@/styles/colors";
import { getJsonData } from "@/data/userWritingProgram";
import { useEffect } from "react";
import { users } from "@/data/userWritingProgram";
import Checkbox from "@/components/Checkbox";
import Vignette from "@/components/Vignette";
import { Platform } from "react-native";


export default function Index() {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [userList, setUserList] = useState<users[]>([]);
  const [showPass, setShowPass] = useState<boolean>(true);

  useEffect(() => {
    async function getUserList() {
      const list = await getJsonData();
      setUserList(list);
    }

    getUserList();
  }, []);

  const openTabNav = () => {
    if (name === "TEST" && password === "TEST") {
      console.log(userList);
    }
    else if (name.trim() != "" && password.trim() != "") {
      var correctPassword = false;
      for (let i = 0; i < userList.length; i++) {
        if (name === userList[i].username) {
          if (password === userList[i].password) {
            correctPassword = true;
            setName(name);
            router.push({
              pathname: "/menuscreen",
              params: { name, password },
            });
          }
        }
      }
      if (!correctPassword) {
        alert("Your username or password is incorrect");
      }
    } else alert("Please enter your name and password");
  };

  return (
    <KeyboardAvoidingView style={styles.parentContainer} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
      <View style={[defaultStyles.iPhoneScreen, {paddingTop: 60}]}>
        <Vignette style={{marginTop: -50}}/>
        <View style={[defaultStyles.container,{marginTop: 50}]}>
          <View style={styles.logo}>
          <Image
            source={require("@/assets/images/homepageiconsmall.png")}
            width={330}
            height={330}
          />
          <Text style={styles.title}>honeyImGaming</Text>
        </View>

        <TextInput
          style={defaultStyles.textFields}
          placeholder="Username"
          value={name}
          onChangeText={setName}
        />

<View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
        <TextInput
          style={[defaultStyles.textFields, {marginTop: -1, fontFamily: "bodytext"}]}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={showPass}
        />
        <Checkbox background={colors.text.darktheme} size={25} onPress={() => setShowPass(!showPass)}/>
</View>
        
        <TouchableOpacity
          style={[defaultStyles.largeButton, {backgroundColor: "white"}]}
          activeOpacity={1}
          onPress={() => {
            openTabNav();
          }}
        >
          <MaterialCommunityIcons name="login" size={24} color="black" style={{marginRight: 5}}/>
          <Text style={[styles.loginButtonText, {fontFamily: "bodytext"}]}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[defaultStyles.largeButton, {backgroundColor: "black", marginTop: -2}]}
          activeOpacity={1}
          onPress={() => {
            router.push({ pathname: "/makeaccount", params: { name } });
          }}
        >
          <MaterialCommunityIcons name="account-plus" size={24} color="white" style={{marginRight: 5}}/>
          <Text style={[styles.signUpButtonText, {fontFamily: "bodytext"}]}>Sign up</Text>
        </TouchableOpacity>
        </View>
        <Vignette style={{marginTop: -90, transform: [{rotate: "180deg"}]}}/>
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

  loginButtonText: {
    fontSize: 14,
    color: colors.text.lighttheme,
    fontWeight: "bold",
  },

  signUpButtonText: {
    fontSize: 14,
    color: colors.text.darktheme,
    fontWeight: "bold",
  },

  title: {
    fontSize: 55,
    fontWeight: "bold",
    color: colors.text.lighttheme,
    marginTop: 4,
    fontFamily: "titlehex",
    textAlign: "center"
  },

  logo: {
    marginTop: -200,
    alignItems: "center",
  },
});
