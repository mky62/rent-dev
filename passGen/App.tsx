import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';

const App: React.FC = () => {
  const [password, setPassword] = useState('');
  const [isPassGen, setIsPassGen] = useState(false);
  const [passwordLength, setPasswordLength] = useState('');
  const [characters, setCharacters] = useState('');

  const [numbers, setNumbers] = useState(false);
  const [lowercase, setLowercase] = useState(false);
  const [uppercase, setUppercase] = useState(false);
  const [symbols, setSymbols] = useState(false);

  /* -----------------------------------------
     Build character set
  ----------------------------------------- */
  useEffect(() => {
    let chars = '';

    if (numbers) chars += '0123456789';
    if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (symbols) chars += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    setCharacters(chars);
  }, [numbers, lowercase, uppercase, symbols]);

  /* -----------------------------------------
     Auto-generate password
  ----------------------------------------- */
  useEffect(() => {
    const length = Number(passwordLength);

    if (
      length >= 5 &&
      length <= 16 &&
      characters.length > 0
    ) {
      const generated = createPassword(characters, length);
      setPassword(generated);
      setIsPassGen(true);
    }
  }, [characters, passwordLength]);

  /* -----------------------------------------
     Manual generate (button)
  ----------------------------------------- */
  const generatePasswordString = () => {
    const length = Number(passwordLength);

    if (!length || length < 5 || length > 16) {
      Alert.alert('Error', 'Password length must be between 5 and 16');
      return;
    }

    if (!characters) {
      Alert.alert('Error', 'Select at least one character type');
      return;
    }

    const generated = createPassword(characters, length);
    setPassword(generated);
    setIsPassGen(true);
  };

  /* -----------------------------------------
     Password generator
  ----------------------------------------- */
  const createPassword = (chars: string, length: number): string => {
    let result = '';
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * chars.length);
      result += chars[index];
    }
    return result;
  };

  /* -----------------------------------------
     Reset
  ----------------------------------------- */
  const resetPasswordState = () => {
    setPassword('');
    setIsPassGen(false);
    setPasswordLength('');
    setNumbers(false);
    setLowercase(false);
    setUppercase(false);
    setSymbols(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>🔐 PassGen</Text>

        <TextInput
          style={styles.input}
          placeholder="Password Length (5–16)"
          keyboardType="numeric"
          value={passwordLength}
          onChangeText={setPasswordLength}
        />

        <View style={styles.switchRow}>
          <Text>Include Numbers</Text>
          <Switch value={numbers} onValueChange={setNumbers} />
        </View>

        <View style={styles.switchRow}>
          <Text>Include Lowercase</Text>
          <Switch value={lowercase} onValueChange={setLowercase} />
        </View>

        <View style={styles.switchRow}>
          <Text>Include Uppercase</Text>
          <Switch value={uppercase} onValueChange={setUppercase} />
        </View>

        <View style={styles.switchRow}>
          <Text>Include Symbols</Text>
          <Switch value={symbols} onValueChange={setSymbols} />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={generatePasswordString}
        >
          <Text style={styles.buttonText}>Generate Password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={resetPasswordState}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>

        {isPassGen && (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Generated Password</Text>
            <Text style={styles.resultText}>{password}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  resetButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  resultBox: {
    marginTop: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#F2F2F2',
  },
  resultLabel: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 16,
    letterSpacing: 1,
  },
});
