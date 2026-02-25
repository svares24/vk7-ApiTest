import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Text } from 'react-native'; 

export default function List({ adviceList }: { adviceList: string[] }) {
    return (
        <SwipeListView
          data={adviceList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
                <View>
                    <Text style={styles.adviceText}>{item}</Text>
                </View>
            )}
           
            rightOpenValue={-75}
            disableRightSwipe
        />
    );   
}

const styles = StyleSheet.create({
    adviceText: {
        fontSize: 16,
        padding: 10,
        backgroundColor: '#f9f9f9',
        borderBottomWidth: 1,
        borderColor: '#ddd',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
  },
});