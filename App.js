import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';

export default function App() {
  const words = [
    { word: 'banana', hint: 'Fruta amarela' },
    { word: 'computador', hint: 'Máquina que processa dados' },
    { word: 'javascript', hint: 'Linguagem de programação' },
    { word: 'brasil', hint: 'País da América do Sul' },
    { word: 'futebol', hint: 'Esporte popular no Brasil' },
    { word: 'violao', hint: 'Instrumento musical de cordas' },
    { word: 'oceano', hint: 'Grande corpo de água salgada' },
    { word: 'montanha', hint: 'Elevação natural do terreno' },
    { word: 'escola', hint: 'Lugar de aprendizado' },
    { word: 'janela', hint: 'Abertura na parede' },
  ];

  const [currentWord, setCurrentWord] = useState('');
  const [hint, setHint] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [message, setMessage] = useState('');
  const [lastWord, setLastWord] = useState('');

  // imagens da forca (coloque suas imagens na pasta /assets)
  const hangmanImages = [
    require('./assets/img1.png'),
    require('./assets/img2.png'),
    require('./assets/img3.png'),
    require('./assets/img4.png'),
    require('./assets/img5.png'),
    require('./assets/img6.png'),
    require('./assets/img7.png'),
  ];

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    let newWordObj;
    do {
      newWordObj = words[Math.floor(Math.random() * words.length)];
    } while (newWordObj.word === lastWord);

    setCurrentWord(newWordObj.word);
    setHint(newWordObj.hint);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setMessage('');
    setLastWord(newWordObj.word);
  };

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || message) return;

    if (currentWord.includes(letter)) {
      setGuessedLetters([...guessedLetters, letter]);
    } else {
      setWrongGuesses(wrongGuesses + 1);
    }
  };

  const isWinner = currentWord.split('').every((letter) => guessedLetters.includes(letter));
  const isLoser = wrongGuesses >= 6;

  useEffect(() => {
  if (guessedLetters.length === 0 && wrongGuesses === 0) return; // evita checar logo no início

  if (isWinner) {
    setMessage('Você venceu!');
  } else if (isLoser) {
    setMessage(`Você perdeu! A palavra era: ${currentWord}`);
  }
}, [guessedLetters, wrongGuesses]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Jogo da Forca</Text>
      <Text style={styles.hintTitle}>Dica:</Text>
      <Text style={styles.hint}>{hint}</Text>

      <Image source={hangmanImages[wrongGuesses]} style={styles.hangmanImage} />

      <View style={styles.wordContainer}>
        <Text style={styles.wordText}>
          {currentWord.split('').map((letter, i) => (
            <Text key={i} style={styles.letter}>
              {guessedLetters.includes(letter) || isLoser ? letter : '_'}
            </Text>
          ))}
        </Text>
      </View>

      {/* Teclado de letras */}
      <View style={styles.keyboard}>
        {alphabet.map((letter) => {
          const used = guessedLetters.includes(letter);
          return (
            <TouchableOpacity
              key={letter}
              style={[styles.letterButton, used && styles.letterButtonUsed]}
              onPress={() => handleGuess(letter)}
              disabled={used || message !== ''}
            >
              <Text style={styles.letterButtonText}>{letter.toUpperCase()}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.messageBox}>
        <Text style={styles.messageText}>{message}</Text>
        <TouchableOpacity style={styles.restartButton} onPress={startNewGame}>
          <Text style={styles.restartText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>      
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#f3fff3' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  hintTitle: { fontSize: 16, marginTop: 6, fontWeight: '600' },
  hint: { fontSize: 16, marginBottom: 12, textAlign: 'center' },
  hangmanImage: { width: 200, height: 250, resizeMode: 'contain', marginVertical: 12 },
  wordContainer: { marginTop: 12, marginBottom: 6, minHeight: 40, justifyContent: 'center', alignItems: 'center' },
  wordText: { fontSize: 28, letterSpacing: 4 },
  letter: { fontSize: 28, width: 22, textAlign: 'center' },
  keyboard: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 20, justifyContent: 'center' },
  letterButton: { borderWidth: 1, borderColor: '#666', padding: 8, margin: 4, borderRadius: 6, minWidth: 36, alignItems: 'center' },
  letterButtonUsed: { backgroundColor: '#ddd', borderColor: '#bbb' },
  letterButtonText: { fontWeight: '700' },
  messageBox: { marginTop: 16, padding: 12, borderRadius: 8, alignItems: 'center', backgroundColor: '#f3fff3'},
  messageText: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  restartButton: { backgroundColor: '#264653', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8 },
  restartText: { color: '#fff', fontWeight: 700}
});
