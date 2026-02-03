import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/* ---------- utils ---------- */
const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/* ---------- app ---------- */
const App = () => {
  const [equation, setEquation] = useState('');
  const [answer, setAnswer] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [isDivision, setIsDivision] = useState(false);

  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    generateEquation();
  }, []);

  /* ---------- equation generator ---------- */
  const generateEquation = () => {
    const operators = ['+', '-', 'x', '÷', '%'] as const;
    const op = operators[rand(0, operators.length - 1)];

    let a = 0;
    let b = 0;
    let result = 0;

    switch (op) {
      case '+':
        a = rand(1, 50);
        b = rand(1, 50);
        result = a + b;
        setIsDivision(false);
        break;

      case '-':
        a = rand(1, 99);
        b = rand(1, a);
        result = a - b;
        setIsDivision(false);
        break;

      case 'x':
        a = rand(1, 12);
        b = rand(1, 12);
        result = a * b;
        setIsDivision(false);
        break;

      case '÷':
        b = rand(1, 12);
        result = rand(1, 12);
        a = b * result;
        setIsDivision(true);
        break;

      case '%':
        b = rand(1, 12);
        a = rand(1, 99);
        result = a % b;
        setIsDivision(false);
        break;
    }

    setEquation(`${a} ${op} ${b}`);
    setCorrectAnswer(result);
    setAnswer('');
    setStatus('idle');
  };

  /* ---------- answer check ---------- */
  const checkAnswer = () => {
    if (status !== 'idle') return;

    const userValue = Number(answer);
    if (Number.isNaN(userValue)) return;

    setStatus(userValue === correctAnswer ? 'correct' : 'wrong');

    setTimeout(() => {
      generateEquation();
    }, 700); // ⏱ feedback time
  };

  /* ---------- UI ---------- */
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headText}>RandomEq</Text>

        <View style={styles.eqBox}>
          <Text style={styles.randomEq}>{equation}</Text>
        </View>

        <View style={styles.userBox}>
          <TextInput
            value={answer}
            onChangeText={(t) => setAnswer(t.replace(/[^0-9-]/g, ''))}
            keyboardType="numeric"
            placeholder="Answer"
            placeholderTextColor="#555"
            style={[
              styles.ansInput,
              status === 'correct' && styles.correct,
              status === 'wrong' && styles.wrong,
            ]}
          />

          <TouchableOpacity
            style={styles.smallButton}
            onPress={checkAnswer}
          >
            <Text style={styles.btnText}>✓</Text>
          </TouchableOpacity>
        </View>

        {status === 'correct' && (
          <Text style={styles.correctText}>Correct ✓</Text>
        )}

        {status === 'wrong' && (
          <Text style={styles.wrongText}>
            Wrong ✗ (Ans: {correctAnswer})
          </Text>
        )}

        {isDivision && (
          <Text style={styles.hintText}>
            Division always gives an integer
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
};

export default App;

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#2738bb',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headText: {
    fontSize: 42,
    color: '#fff',
    marginBottom: 30,
    fontWeight: '600',
  },
  eqBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  randomEq: {
    fontSize: 48,
    fontWeight: '500',
  },
  userBox: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginBottom: 8,
  },
  ansInput: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 12,
    fontSize: 16,
  },
  correct: {
    borderWidth: 2,
    borderColor: '#3fb950',
  },
  wrong: {
    borderWidth: 2,
    borderColor: '#ff4d4f',
  },
  smallButton: {
    height: 44,
    width: 64,
    borderRadius: 10,
    backgroundColor: '#60c130',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
  correctText: {
    color: '#3fb950',
    fontSize: 16,
    marginBottom: 6,
  },
  wrongText: {
    color: '#ffdddd',
    fontSize: 16,
    marginBottom: 6,
  },
  hintText: {
    fontSize: 14,
    color: '#ffe0e0',
  },
});
