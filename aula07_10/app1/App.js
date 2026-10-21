import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Button } from 'react-native';

import Login from './screens/login/Login';

const Stack = createNativeStackNavigator();

export default function App({ navigation }) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
      
        <Stack.Screen
          name="Login"
          component={Login}
          // options={{
          //   headerShown: false,
          // }}
        />

        {/* <Stack.Screen
          name="Home"
          component={Home}
        /> */}

        <Button 
          title='Entrar' 
          onClick={() => navigation.navigate('Home')}
          color='#007AFF'
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}