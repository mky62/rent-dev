import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ElCards = () => {
    return (
        <View>
            <Text style={styles.headingText}>ElCards</Text>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard1</Text>
                </View>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard2</Text>
                </View>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard3</Text>
                </View>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard4</Text>
                </View>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard5</Text>
                </View>
                <View style={[styles.card, styles.elCard1]}>
                    <Text>ElCard6</Text>
                </View>
            </ScrollView>

        </View>

    )
}

export default ElCards

const styles = StyleSheet.create({
    headingText: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingHorizontal: 10,
    },
    container: {
        padding: 10,
    },
    card: {
        height: 50,
        width: 100,
        margin: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    elCard1: {
        backgroundColor: '#c2801cff',
    },


})