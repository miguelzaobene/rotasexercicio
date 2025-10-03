import { router } from 'expo-router';
import React, { useState } from "react";
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
 
export default function Perfil(){
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
 
    function Mudar() {
        if (senha !== confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }
        alert(`Conta alterada para ${nome}`);
            router.navigate('/')
    }
 
    function back (){
        if (!router.canGoBack()){
            return Alert.alert('Não é possível voltar')
        }
        router.back();
    }
    return(
       <View style={styles.container}>
            <Image
                source={require('../../../componentes/img/logo.png')}
                style={styles.localLogo}
            />
 
            <Text style={styles.title}>Alterar conta</Text>
                       
            <TextInput
                style={styles.input}
                placeholder= "Ramon Dino"
                placeholderTextColor="#888"
                value={nome}
                onChangeText={setNome}
            />
           
            <TextInput
                style={styles.input}
                placeholder="Dino@gmail.com"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />
           
            <TextInput
                style={styles.input}
                placeholder="Ramon2025!"
                placeholderTextColor="#888"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />
           
            <TextInput
                style={styles.input}
                placeholder="Ramon2025!"
                placeholderTextColor="#888"
                secureTextEntry
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
            />
           
            <TouchableOpacity style={styles.button} onPress={Mudar}>
                <Text style={styles.buttonText}>Salvar alterações</Text>
            </TouchableOpacity>
           
            <TouchableOpacity onPress={back}>
                <Text style={styles.back}>Voltar</Text>
            </TouchableOpacity>
       </View>
       
    )
}
 
const styles = StyleSheet.create({
    container: {
        backgroundColor: "#000000ff",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 32
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#fff"
    },
    back: {
        fontSize: 16,
        color: "#fff"
    },
    input: {
        width: "70%",
        height: 50,
        backgroundColor: "#000",
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        color: "#000",
        marginBottom: 10,
        borderWidth: 2,
        borderColor: "red",
      },
      button: {
        width: "70%",
        height: 50,
        backgroundColor: "red",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
      },
      buttonText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
      },
      localLogo: {
        width: 120,
        height: 120,
        marginBottom: 10,
    },
})