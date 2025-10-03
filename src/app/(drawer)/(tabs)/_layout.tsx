import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
 
export default function TabLayout(){
    return(
        <Tabs screenOptions={{
            headerShown: false,
            tabBarLabelPosition: 'beside-icon',
            tabBarStyle: {
                flexDirection: 'row',
                backgroundColor: '#fff',
                   
            }
        }}>
            <Tabs.Screen
                    name='index'
                    options={{
                        tabBarLabel: 'Produtos',
                        tabBarIcon: ({ size }) => <MaterialIcons
                        name='list' color='red' size={size}/>,
                        tabBarItemStyle: {flex: 1},
                        tabBarActiveTintColor:"red",
                        tabBarStyle: {
        backgroundColor: "#fff"
    },
                    }}
            />
        </Tabs>
    )
}