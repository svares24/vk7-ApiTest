import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import List from './components/list';

export default function App() {
  const [text, setText] = useState('');
  const [adviceList, setAdviceList] = useState<string[]>([]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ask the api advice!</Text>
      <TextInput  onChangeText={newText => setText(newText)}
      placeholder="Type your query here..." 
      style={styles.input}/>

      <Button
        title="Get Advice"
        onPress={ () =>
          {
            setAdviceList([]);
            fetch(`https://api.adviceslip.com/advice/search/${text}`)
              .then(response => response.json())
              .then(data => {
                const results: string[] = [];
                const pushSentences = (str: string) => {
                  str
                    .split('. ')
                    .map(s => s.trim())
                    .forEach(s => { if (s) results.push(s); });
                };

                if (data && Array.isArray(data.slips) && data.slips.length > 0) {
                  data.slips.forEach((slip: { advice: string }) => {
                    pushSentences(slip.advice);
                  });
                } 

                else {
                  results.push('No advice found.');
                }
                setAdviceList(results);
              })
              .catch(() => {
                alert('Failed to fetch advice. Please try again.');
              });
          }
        }
       />

      <List adviceList={adviceList} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
  adviceText: {
    marginTop: 50,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '80%',
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
});
