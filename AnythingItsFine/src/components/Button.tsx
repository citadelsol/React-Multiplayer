import React from "react";
import { StyleSheet, Text, TouchableHighlight } from "react-native";

type propsType = {
  text: string;
  backgroundColor?: string;
  textColor?: string;
  onPress: () => void;
  borderColor?: string;
  width: any;
  fontSize?: number;
  height?: number;
  disabled?: boolean;
};

const Button: React.FC<propsType> = ({
  text,
  backgroundColor = "#F4FDFF",
  textColor = "#000000",
  onPress,
  width,
  fontSize = 23,
  height = 40,
  disabled = false,
}) => {
  return (
    <TouchableHighlight
      style={[
        styles.buttonContainer,
        {
          backgroundColor: backgroundColor,
          justifyContent: "center",
          borderRadius: 7,
          width: width,
          height: height,
        },
      ]}
      onPress={onPress}
      //searched up how to disable a touchableHighlight: https://www.google.com/search?q=is+it+possible+to+disable+touchablehighlight+on+click&oq=is+it+possible+to+disable+touchablehighlight+on+click&gs_lcrp=EgRlZGdlKgYIABBFGDkyBggAEEUYOTIKCAEQABiABBiiBDIHCAIQABjvBTIHCAMQABjvBTIHCAQQABjvBTIICAUQ6QcY_FXSAQg5MzM2ajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8
      disabled={disabled}
    >
      <Text
        style={[
          styles.buttonText,
          {
            color: textColor,
            textAlign: "center",
            fontSize: fontSize,
            fontFamily: "bold",
          },
        ]}
      >
        {text}
      </Text>
    </TouchableHighlight>
  );
};

export default Button;

const styles = StyleSheet.create({
  buttonContainer: {
    height: 40,
    width: 120,
    alignContent: "center",
  },
  buttonText: {
    fontSize: 16,
  },
});
