import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FlatCards() {
    return (
        <View>
            <Text style={styles.headingText}>FlatCards</Text>
            <View style={styles.container}>
                <View style={[styles.card, styles.blueCard]}>
                    <Text>Blue</Text>
                </View>
                <View style={[styles.card, styles.greenCard]}>
                    <Text>Green</Text>
                </View>
                <View style={[styles.card, styles.yellowCard]}>
                    <Text>Yellow</Text>
                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 10
    },
    container: {
        flex: 1,
        flexDirection: 'row',

    },
    card: {
        flex: 1,
        height: 100,
        width: 100,
        margin: 10,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    blueCard: {
        backgroundColor: '#1c38c2ff',
        padding: 10
    },
    greenCard: {
        backgroundColor: '#27c21cff',
        padding: 10
    },
    yellowCard: {
        backgroundColor: '#f7f731ff',
        padding: 10
    }
})