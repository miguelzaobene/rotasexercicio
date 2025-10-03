import { router } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
 
export default function Produtos(){
    return(
        <View style={styles.container}>
            <Image
                source={require('../../../../componentes/img/logo.png')}
                style={styles.localLogo}
            />
 
            <Text style={styles.title}>Lista de Produtos</Text>
 
            <Image
                source={require('../../../../componentes/img/halteres.png')}
                style={styles.localImage}
            />
 
            <Image
                source={require('../../../../componentes/img/handgrip.png')}
                style={styles.localImage}
            />
            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.textButton}>Voltar</Text>
            </TouchableOpacity>      
        </View>
    )
}
 
const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        gap:20,
        backgroundColor: '#000'
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#fff"
    },
    textButton: {
        fontSize: 16,
        color: '#fff'
    },
    button: {
        backgroundColor: "red",
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 10
    },
    localLogo: {
        width: 120,
        height: 120,
        marginBottom: 10,
    },
    localImage: {
        width: 200,
        height: 180,
        marginBottom: 1,
        marginTop: 1
    }
});