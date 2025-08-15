import { StatusBar } from 'expo-status-bar';

import Home from './src/pages/Home'
import Cadastro from './src/pages/Cadastro'
import Login from './src/pages/Login'

// Fornece o componente que vai envolver nossa navegação!
import { NavigationContainer } from '@react-navigation/native';
// Importando as funções da Rota Stack
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false, }}>
        <Stack.Screen name='Home' component={Home}></Stack.Screen>
        <Stack.Screen name='Cadastro' component={Cadastro}></Stack.Screen>
        <Stack.Screen name='Login' component={Login}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>


  );
}

