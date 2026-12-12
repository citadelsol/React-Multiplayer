import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type guessType = {
    guess: string;
    id?: number | string;
    colorArray: string[];
};

const LewordGuess: React.FC<guessType> = ({

    guess,
    id = Date.now().toString(),
    colorArray

}) => {
    //Ensures the guess has 6 slots, searched it up: https://www.google.com/search?client=firefox-b-1-d&q=how+to+pad+a+string+in+react+native+to+a+specific+length
    const paddedGuess = guess.padStart(6, ' ');
    const color0 = colorArray[0];
    const color1 = colorArray[1];
    const color2 = colorArray[2];
    const color3 = colorArray[3];
    const color4 = colorArray[4];
    const color5 = colorArray[5];

    return (
        <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", marginVertical: 4 }}>
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                <Text style={[styles.zoomLetter, { fontSize: 18, color: "white" }]}>Guess {id}: </Text>
                <Text style={[styles.zoomLetter, { color: color0 }]}>{guess[0]?.toUpperCase()}</Text>
                <Text style={[styles.zoomLetter, { color: color1 }]}>{guess[1]?.toUpperCase()}</Text>
                <Text style={[styles.zoomLetter, { color: color2 }]}>{guess[2]?.toUpperCase()}</Text>
                <Text style={[styles.zoomLetter, { color: color3 }]}>{guess[3]?.toUpperCase()}</Text>
                <Text style={[styles.zoomLetter, { color: color4 }]}>{guess[4]?.toUpperCase()}</Text>
                <Text style={[styles.zoomLetter, { color: color5 }]}>{guess[5]?.toUpperCase()}</Text>
            </View>
        </View>
    )
}

export default LewordGuess

const styles = StyleSheet.create({

    zoomLetter: {
        fontSize: 40,
        textAlign: "center",
    },
})