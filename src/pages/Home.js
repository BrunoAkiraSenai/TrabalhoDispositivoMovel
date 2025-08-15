import React from "react";
import { useState } from "react";
import { Text, View, ImageBackground, TouchableOpacity, Image } from 'react-native';

// IMPORT STYLES
import { styles } from "../styles/styles"

// Quando importamos o useNavigation ele nos retorna uma instância de navegação
// Isso nos prmite acessar todos os métodos referente a navegação ( navigate, goBack )
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation()
  return (
    <ImageBackground source={require("../images/ImagemFundo.jpg")} style={styles.container} blurRadius={1}>
      <Image style={{ height: 200, width: 200 }} source={require("../images/flor.png")}></Image>
      <Text style={styles.welcome}>Welcome</Text>
      <Text style={styles.meditation}>Do meditation. Stay focused. Live a healthy life.</Text>
      <TouchableOpacity style={{
        width: "80%",
        height: 50,
        borderRadius: 16,
        backgroundColor: "rgba(0, 255, 41, 0.3)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1",
        backdropFilter: "blur(4.3px)",
        WebkitBackdropFilter: "blur(4.3px)",
        border: "1px solid rgba(0, 255, 41, 0.29)",
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        bottom: 70,
      }} onPress={() => navigation.navigate("Login")}><Text style={styles.btnlogin}>Login With Email</Text></TouchableOpacity>
      <View style={styles.viewSignUp}>
        <Text style={{ color: 'white', }}>Don't have an account? </Text>
        <TouchableOpacity style={{ fontWeight: 600, }} onPress={() => navigation.navigate("Cadastro")}><Text style={styles.btnsign}>Sign Up</Text></TouchableOpacity>

      </View>
    </ImageBackground >
  )
}
