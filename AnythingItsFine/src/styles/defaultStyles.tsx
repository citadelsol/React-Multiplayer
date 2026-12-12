import { StyleSheet } from "react-native";
import colors from "./colors";

const defaultStyles = StyleSheet.create({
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
    textFields: {
        height: 30,
        width: 275,
        backgroundColor: colors.pages.secondary,
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 6,
        fontSize: 14,
        color: colors.text.lighttheme,
        textAlign: "center",
        fontFamily: "bodytext"
    },
    largeButton: {
        height: 34,
        width: 250,
        flexDirection: "row",
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 10,
    },
    bodyText: {
        fontFamily: "bodytext"
    },
    container: {
        justifyContent: "center",
        alignItems: "center",
    },
});

export default defaultStyles;

