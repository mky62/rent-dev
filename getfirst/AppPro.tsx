import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Text, StyleSheet, useColorScheme } from 'react-native';

function AppPro() {

    const isDarkMode = useColorScheme() === 'dark';
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text style={isDarkMode ? styles.whiteText : styles.darkText}>
                    Hello World
                </Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1e2bddff',
    },
    whiteText: {
        color: '#ffffffff',
    },
    darkText: {
        color: '#000000',
    }
})

export default AppPro;
