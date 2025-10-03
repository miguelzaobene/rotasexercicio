import { MaterialIcons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
 
export default function DrawerLayout(){
    return(
        <GestureHandlerRootView>
            <Drawer screenOptions={{ title: 'Navegador'}}>
                <Drawer.Screen
                    name='(tabs)'
                    options={{
                        drawerLabel: 'Inicio',
                        drawerIcon: ({ color, size }) => <MaterialIcons
                        name='home' color={color} size={size}/>
                    }}
                />
                <Drawer.Screen
                    name='perfil'
                    options={{
                        drawerLabel: 'Perfil',
                        drawerIcon: ({ color, size }) => <MaterialIcons
                        name='person' color={color} size={size}/>
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    )
}
 