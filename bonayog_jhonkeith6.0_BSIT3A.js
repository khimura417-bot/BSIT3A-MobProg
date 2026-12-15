//Activity 6: Multi-Tab Application with Shared State

import React, { createContext, useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// 1. Global Context & Provider
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [username, setUsername] = useState('Jhon Keith');
  const [status, setStatus] = useState('BSIT 3-A Student');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const updateProfile = (newName, newStatus) => {
    if (!newName.trim() || !newStatus.trim()) {
      setError('Name and status cannot be empty.');
      return;
    }

    setError('');
    setIsSaving(true);

    setTimeout(() => {
      setUsername(newName.trim());
      setStatus(newStatus.trim());
      setIsSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider
      value={{
        username,
        status,
        isDarkMode,
        setIsDarkMode,
        isSaving,
        error,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// 2. Tab 1: Home Screen (Reads Global State)
function HomeTab() {
  const { username, status, isDarkMode } = useContext(AppContext);

  const theme = {
    bg: isDarkMode ? '#121212' : '#f5f5f5',
    card: isDarkMode ? '#1e1e1e' : '#ffffff',
    text: isDarkMode ? '#ffffff' : '#111111',
    subtext: isDarkMode ? '#bbbbbb' : '#555555',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.header, { color: theme.text }]}>Dashboard Feed</Text>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.subLabel, { color: theme.subtext }]}>Active User</Text>
        <Text style={[styles.value, { color: theme.text }]}>{username}</Text>

        <Text style={[styles.subLabel, { color: theme.subtext, marginTop: 12 }]}>
          Current Status
        </Text>
        <Text style={[styles.value, { color: theme.text }]}>{status}</Text>

        <Text style={[styles.subLabel, { color: theme.subtext, marginTop: 12 }]}>
          Theme Mode
        </Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {isDarkMode ? 'Dark Mode' : 'Light Mode'}
        </Text>
      </View>
    </View>
  );
}

// 3. Tab 2: Profile Screen (Updates Global State + Loading/Error States)
function ProfileTab() {
  const {
    username,
    status,
    isDarkMode,
    setIsDarkMode,
    isSaving,
    error,
    updateProfile,
  } = useContext(AppContext);

  const [nameInput, setNameInput] = useState(username);
  const [statusInput, setStatusInput] = useState(status);

  const theme = {
    bg: isDarkMode ? '#121212' : '#f5f5f5',
    card: isDarkMode ? '#1e1e1e' : '#ffffff',
    text: isDarkMode ? '#ffffff' : '#111111',
    inputBg: isDarkMode ? '#2c2c2c' : '#eeeeee',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.header, { color: theme.text }]}>Profile & Settings</Text>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.text }]}>Display Name</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text }]}
          value={nameInput}
          onChangeText={setNameInput}
          placeholder="Enter name"
          placeholderTextColor="#888"
        />

        <Text style={[styles.label, { color: theme.text }]}>Status</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text }]}
          value={statusInput}
          onChangeText={setStatusInput}
          placeholder="Enter status"
          placeholderTextColor="#888"
        />

        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: theme.text }]}>Dark Mode</Text>
          <Switch value={isDarkMode} onValueChange={setIsDarkMode} />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {isSaving ? (
          <Text style={styles.savingText}>Saving...</Text>
        ) : (
          <TouchableOpacity
            style={styles.button}
            onPress={() => updateProfile(nameInput, statusInput)}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// 4. Root App with NavigationContainer & Tab Navigator
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeTab} />
          <Tab.Screen name="Profile" component={ProfileTab} />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    padding: 20,
    borderRadius: 10,
  },
  subLabel: {
    fontSize: 13,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 14,
    fontSize: 15,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  savingText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
    marginTop: 14,
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 8,
  },
});