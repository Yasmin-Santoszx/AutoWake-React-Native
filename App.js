import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Telas principais
import InicialScreen from "./src/screens/InicialScreen";
import LoginScreen from "./src/screens/LoginScreen";
import CadastroScreen from "./src/screens/CadastroScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SplashScreen from "./src/screens/SplashScreen";
import ProfileScreen from "./src/screens/ProfileScreen";  

// Telas de Relatórios
import IndexScreen from "./src/screens/IndexScreen";
import CreateScreen from "./src/screens/CreateScreen";
import EditScreen from "./src/screens/EditScreen";
import ShowScreen from "./src/screens/ShowScreen";

// Telas de Funcionários
import FuncionariosScreen from "./src/screens/FuncionariosScreen";
import CreateFuncionariosScreen from "./src/screens/CreateFuncionariosScreen";
import EditFuncionariosScreen from "./src/screens/EditFuncionariosScreen";
import ShowFuncionariosScreen from "./src/screens/ShowFuncionariosScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        {/* Telas principais */}
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Inicial"
          component={InicialScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Cadastro"
          component={CadastroScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Perfil"
          component={ProfileScreen}
          options={{ headerShown: false }}
        />

        {/* Telas de Relatórios */}
        <Stack.Screen
          name="Relatorios"
          component={IndexScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CreateRelatorio"
          component={CreateScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Edit"
          component={EditScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Show"
          component={ShowScreen}
          options={{ headerShown: false }}
        />

        {/* Telas de Funcionários */}
        <Stack.Screen
          name="Funcionarios"
          component={FuncionariosScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CreateFuncionario"
          component={CreateFuncionariosScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="EditFuncionario"
          component={EditFuncionariosScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ShowFuncionario"
          component={ShowFuncionariosScreen}
          options={{ headerShown: false }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}