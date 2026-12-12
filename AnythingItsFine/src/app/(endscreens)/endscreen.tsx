import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import defaultStyles from '@/styles/defaultStyles';
import colors from '@/styles/colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Vignette from '@/components/Vignette';

export default function HostEndScreen() {

    const router = useRouter();

    const { firstPlayer, firstPlayerWins, secondPlayer, secondPlayerWins} = useLocalSearchParams();

    return (
        <View style={styles.parentContainer}>
            <View style={defaultStyles.iPhoneScreen}>
                <Vignette style={{ marginTop: -600 }}/>

                <Text style={{color: colors.text.lighttheme, fontSize: 30, fontFamily: "Courier New", fontWeight: "bold"}}>{firstPlayer}</Text>
                <Text style={{color: colors.text.lighttheme, fontSize: 20, fontFamily: "Courier New"}}>{firstPlayerWins} wins!</Text>
                <Text style={{color: colors.text.lighttheme, fontSize: 30, fontFamily: "Courier New", fontWeight: "bold"}}>{secondPlayer}</Text>
                <Text style={{color: colors.text.lighttheme, fontSize: 20, fontFamily: "Courier New"}}>{secondPlayerWins} wins!</Text>
                <TouchableOpacity style={[defaultStyles.largeButton, {backgroundColor: colors.pages.buttonBackground}]} onPress={() => {router.push("/")}}>
                    <Text style={{color: colors.text.darktheme, fontFamily: "bodytext", fontSize: 18}}>Return to home</Text>
                </TouchableOpacity>

                <Vignette style={{ marginTop: 0, transform: [{ rotate: "180deg" }], marginBottom: -525 }} />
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
})