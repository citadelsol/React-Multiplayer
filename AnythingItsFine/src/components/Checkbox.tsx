import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useState } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type checkboxType = {
    background: string;
    size: number;
    onPress: () => void;
};



const Checkbox: React.FC<checkboxType> = ({
    background,
    size,
    onPress
}) => {
    const [bg, setBg] = useState<string>(background);
    const [checked, setChecked] = useState<boolean>(false);

    const backgroundPicker = () => {
        if (bg === background) {
            setBg("#000000");
        }
        else {
            setBg(background);
        }
    };
    return (
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
            <TouchableOpacity style={{ backgroundColor: checked ? bg : background, width: size, height: size, borderRadius: 4, flexDirection: "row", marginRight: 3, marginTop: 5, marginBottom: 5 }} onPress={() => {
                backgroundPicker();
                onPress();
                setChecked(!checked);
            }}>
                <MaterialCommunityIcons name={checked ? "checkbox-outline" : "square"} size={size} style={{color: checked ? "green" : "white"}}/>
            </TouchableOpacity>
            <Text style={{fontSize: 20, fontFamily: "Courier New", fontWeight: "semibold"}}>Show password</Text>
        </View>

    )
}

export default Checkbox

const styles = StyleSheet.create({})