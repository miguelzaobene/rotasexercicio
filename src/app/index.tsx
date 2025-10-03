import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
 
export default function Index(){
    function signup(){
        router.navigate("/sing-up");
    }
 
    function signin(){
        router.navigate("/(drawer)/(tabs)");
    }
 
    return(
        <View style={styles.container}>

            <Image
                    source={require('../../componentes/img/logo.png')}
                    style={styles.localLogo}
                />

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.button} onPress={signin}>
                    <Text style={styles.title}>Entrar</Text>
                </TouchableOpacity>
 
                <TouchableOpacity activeOpacity={0.6} style={styles.button} onPress={signup}>
                    <Text style={styles.title}>Criar Conta</Text>
                </TouchableOpacity>
            </View>

            <Image
                source={require('../../componentes/img/banner.png')}
                style={styles.localImage}
            />
 
            <View style={styles.footer}>
                    <Text style={styles.text}>Desenvolvido Senai - 2025</Text>
            </View>
        </View>
    )
}
 
const styles = StyleSheet.create({
    container: {
        backgroundColor: "#000000ff",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,  
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#fff"
    },
    button: {
        backgroundColor: "red",
        borderRadius: 10,
        width: 150,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
 
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,                  
    },      
    header:{
        flexDirection:"row",
        width:"100%",
        justifyContent:"flex-end"
    },
    localImage: {
        width: 360,
        height: 450,
        marginBottom: 20,
        marginTop: 20
    },
    localLogo: {
        width: 120,
        height: 120,
        marginBottom: 10,
    },
    text: {
        color: "red",
        fontSize: 14,
        fontWeight: "bold"
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        backgroundColor: "#ffffffff",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#444",
      }
});