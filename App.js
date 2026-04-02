import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import TelaDados from './TelaDados';
import TelaConfirmacao from './TelaConfirmacao';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TelaDados" component={TelaDados} />
        <Stack.Screen 
          name="TelaConfirmacao" 
          component={TelaConfirmacao}
          options={({ navigation }) => ({
            headerShown: true,
            headerTitle: 'Confirmação do Currículo',
            headerTitleAlign: 'center',
            headerStyle: { backgroundColor: '#276AC2' },
            headerTintColor: '#FFFFFF',
            headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginLeft: 16 }}>
                <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
              </TouchableOpacity>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}