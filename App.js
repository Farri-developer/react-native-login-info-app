import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Platform,
  Animated,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';

const Stack = createStackNavigator();

// Define a dark theme color palette
const darkTheme = {
  background: '#181A20',
  card: '#23262F',
  inputBackground: '#23262F',
  inputBorder: '#353945',
  inputText: '#F4F5F6',
  primary: '#29A19C',
  accent: '#FFB86C',
  error: '#FF5555',
  buttonText: '#F4F5F6',
  title: '#F4F5F6',
  label: '#B5B5B5',
  genderUnselected: '#353945',
  genderSelected: '#29A19C',
};

const modernFont = Platform.OS === 'ios' ? 'Avenir' : 'Roboto';

function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '12345678') {
      setError('');
      navigation.replace('UserInfoForm', { username });
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: darkTheme.background }]}>
      <Text style={[styles.title, { color: darkTheme.title }]}>Login</Text>
      <View style={[styles.inputContainer, { backgroundColor: darkTheme.card }]}>
        <TextInput
          style={[styles.input, { backgroundColor: darkTheme.inputBackground, borderColor: darkTheme.inputBorder, color: darkTheme.inputText }]}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          placeholderTextColor={darkTheme.label}
        />
        <TextInput
          style={[styles.input, { backgroundColor: darkTheme.inputBackground, borderColor: darkTheme.inputBorder, color: darkTheme.inputText }]}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={darkTheme.label}
        />
        {error ? <Text style={[styles.error, { color: darkTheme.error }]}>{error}</Text> : null}
        <AnimatedButton style={[styles.button, { backgroundColor: darkTheme.primary }]} onPress={handleLogin}>
          <Text style={[styles.buttonText, { color: darkTheme.buttonText }]}>Login</Text>
        </AnimatedButton>
      </View>
    </SafeAreaView>
  );
}

function UserInfoFormScreen({ navigation, route }) {
  const [name, setName] = useState(route.params?.name || '');
  const [age, setAge] = useState(route.params?.age || '');
  const [gender, setGender] = useState(route.params?.gender || '');
  const [qualification, setQualification] = useState(route.params?.qualification || '');

  const handleSave = () => {
    if (!name || !age || !gender || !qualification) {
      Alert.alert('Please fill all fields');
      return;
    }
    navigation.navigate('UserDetail', {
      name,
      age,
      gender,
      qualification,
      username: route.params?.username,
      formData: { name, age, gender, qualification },
    });
  };

  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: darkTheme.background }]}>
      <Text style={[styles.title, { color: darkTheme.title }]}>User Information</Text>
      <View style={[styles.inputContainer, { backgroundColor: darkTheme.card }]}>
        <TextInput
          style={[styles.input, { backgroundColor: darkTheme.inputBackground, borderColor: darkTheme.inputBorder, color: darkTheme.inputText }]}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor={darkTheme.label}
        />
        <TextInput
          style={[styles.input, { backgroundColor: darkTheme.inputBackground, borderColor: darkTheme.inputBorder, color: darkTheme.inputText }]}
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholderTextColor={darkTheme.label}
        />
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              { backgroundColor: gender === 'Male' ? darkTheme.genderSelected : darkTheme.genderUnselected },
            ]}
            onPress={() => setGender('Male')}
          >
            <Text style={[styles.genderText, { color: darkTheme.inputText }]}>Male</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              { backgroundColor: gender === 'Female' ? darkTheme.genderSelected : darkTheme.genderUnselected },
            ]}
            onPress={() => setGender('Female')}
          >
            <Text style={[styles.genderText, { color: darkTheme.inputText }]}>Female</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              { backgroundColor: gender === 'Other' ? darkTheme.genderSelected : darkTheme.genderUnselected },
            ]}
            onPress={() => setGender('Other')}
          >
            <Text style={[styles.genderText, { color: darkTheme.inputText }]}>Other</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={[styles.input, { backgroundColor: darkTheme.inputBackground, borderColor: darkTheme.inputBorder, color: darkTheme.inputText }]}
          placeholder="Qualification"
          value={qualification}
          onChangeText={setQualification}
          placeholderTextColor={darkTheme.label}
        />
        <AnimatedButton style={[styles.button, { backgroundColor: darkTheme.primary }]} onPress={handleSave}>
          <Text style={[styles.buttonText, { color: darkTheme.buttonText }]}>Save</Text>
        </AnimatedButton>
        <AnimatedButton
          style={[styles.button, { backgroundColor: darkTheme.error, marginTop: 10 }]}
          onPress={handleLogout}
        >
          <Text style={[styles.buttonText, { color: darkTheme.buttonText }]}>Logout</Text>
        </AnimatedButton>
      </View>
    </SafeAreaView>
  );
}

function UserDetailScreen({ navigation, route }) {
  const { name, age, gender, qualification, formData } = route.params;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: darkTheme.background }]}>
      <Text style={[styles.title, { color: darkTheme.title }]}>User Details</Text>
      <View style={[styles.card, { backgroundColor: darkTheme.card }]}>
        <Text style={[styles.cardText, { color: darkTheme.inputText }]}>Name: {name}</Text>
        <Text style={[styles.cardText, { color: darkTheme.inputText }]}>Age: {age}</Text>
        <Text style={[styles.cardText, { color: darkTheme.inputText }]}>Gender: {gender}</Text>
        <Text style={[styles.cardText, { color: darkTheme.inputText }]}>Qualification: {qualification}</Text>
      </View>
      <View style={styles.buttonRow}>
        <AnimatedButton
          style={[styles.button, { backgroundColor: darkTheme.primary }]}
          onPress={() =>
            navigation.navigate('UserInfoForm', { ...formData })
          }
        >
          <Text style={[styles.buttonText, { color: darkTheme.buttonText }]}>Back</Text>
        </AnimatedButton>
        <AnimatedButton
          style={[styles.button, { backgroundColor: darkTheme.error }]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={[styles.buttonText, { color: darkTheme.buttonText }]}>Back to Login</Text>
        </AnimatedButton>
      </View>
    </SafeAreaView>
  );
}

function AnimatedButton({ onPress, style, children }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{ borderRadius: style?.borderRadius || 14 }}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="UserInfoForm" component={UserInfoFormScreen} />
        <Stack.Screen name="UserDetail" component={UserDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontFamily: modernFont,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
    padding: 25,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  input: {
    width: '100%',
    fontFamily: modernFont,
    fontSize: 18,
    borderRadius: 12,
    padding: 12,
    marginVertical: 10,
    borderWidth: 1,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    marginTop: 18,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    fontFamily: modernFont,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  error: {
    fontFamily: modernFont,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
    width: '100%',
  },
  genderButton: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  genderText: {
    fontFamily: modernFont,
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    padding: 28,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    marginVertical: 20,
    width: '100%',
    alignItems: 'center',
  },
  cardText: {
    fontFamily: modernFont,
    fontSize: 20,
    marginVertical: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
});