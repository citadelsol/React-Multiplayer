import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
 
type vignetteType = {
    style: {};
};
 
const Vignette: React.FC<vignetteType> = ({style}) => {
  return (
    <View style={{zIndex: -9999, justifyContent: "center"}}>
      <Image source={require("@/assets/images/hcvignette.png")} style={style}/>
    </View>
  )
}

export default Vignette

const styles = StyleSheet.create({})