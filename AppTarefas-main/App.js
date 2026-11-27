import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity } from 'react-native';

import ListarTarefas from './componentes/Tarefa/ListarTarefas';
import ListarTarefa from './componentes/Tarefa/ListarTarefa';
import EditarTarefa from './componentes/Tarefa/EditarTarefa';
import CadastrarTarefa from './componentes/Tarefa/CadastrarTarefa';

import ListarResponsaveis from './componentes/Responsavel/ListarResponsaveis';
import ListarResponsavel from './componentes/Responsavel/ListarResponsavel';
import CadastrarResponsavel from './componentes/Responsavel/CadastrarResponsavel';
import EditarResponsavel from './componentes/Responsavel/EditarResponsavel';

import Login from './componentes/Login/Login';
import Home from './componentes/Home/Home';
import Perfil from './componentes/Perfil/Perfil';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName='Home'
      screenOptions={{
        tabBarStyle: {
          height: 80,
          paddingBottom: 10,
          paddingTop: 10,
        },
        headerShown: false
      }}
    >
      <Tab.Screen
        name='Home'
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (<Ionicons name="home" size={size} color={color} />),
        }}
      />
      <Tab.Screen
        name='Tarefas'
        component={ListarTarefas}
        options={{
          headerShown: true, 
          headerTitle: "Lista de Tarefas", 
          headerStyle: {
            backgroundColor: '#2563eb', 
          },
          headerTintColor: '#ffffff', 
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({ color, size }) => (<Ionicons name="checkbox" size={size} color={color} />),
        }}
      />
      <Tab.Screen
        name="Responsaveis"
        component={ListarResponsaveis}
        options={({ navigation }) => ({
          headerShown: true, 
          headerTitle: "Lista de ResponsÃ¡veis", 
          headerStyle: {
            backgroundColor: '#2563eb', 
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({ color, size }) => (<Ionicons name="people" size={size} color={color} />),
          headerRight: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate('CadastrarResponsavel')}
              style={{ marginRight: 15 }}
            >
              <Ionicons name="add-circle" size={28} color="#ffffff" />
            </TouchableOpacity>
          ),
        })}
      />
      <Tab.Screen
        name='Perfil'
        component={Perfil}
        options={{
          headerShown: true,
          headerTitle: "Meu Perfil",
          headerStyle: {
            backgroundColor: '#2563eb',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({ color, size }) => (<Ionicons name="person" size={size} color={color} />),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#2563eb" translucent={false} />

      <Stack.Navigator initialRouteName='Login' screenOptions={{ headerShown: true }}>
        <Stack.Screen name='Main' component={MyTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name='Login'
          component={Login}
          options={{ headerShown: false }}
        />
        {/* Rotas de Tarefas */}
        <Stack.Screen
          name='ListarTarefa'
          component={ListarTarefa}
          options={{
            title: 'Detalhes da Tarefa',
            headerStyle: { backgroundColor: '#f4511e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <Stack.Screen
          name='EditarTarefa'
          component={EditarTarefa}
          options={{
            title: 'Atualizando Tarefa',
            headerStyle: { backgroundColor: '#f4511e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <Stack.Screen
          name='CadastrarTarefa'
          component={CadastrarTarefa}
          options={{
            title: 'Cadastro de Tarefa',
            headerStyle: { backgroundColor: '#f4511e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />

        {/* Rotas de ResponsÃ¡veis */}
        <Stack.Screen
          name='ListarResponsavel'
          component={ListarResponsavel}
          options={{
            title: 'Detalhes do ResponsÃ¡vel',
            headerStyle: { backgroundColor: '#2563eb' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <Stack.Screen
          name='EditarResponsavel'
          component={EditarResponsavel}
          options={{
            title: 'Atualizando ResponsÃ¡vel',
            headerStyle: { backgroundColor: '#f4511e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
        <Stack.Screen
          name='CadastrarResponsavel'
          component={CadastrarResponsavel}
          options={{
            title: 'Cadastro de ResponsÃ¡vel',
            headerStyle: { backgroundColor: '#2563eb' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}