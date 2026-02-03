import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FlatCards from './FlatCards'
import ElCards from './ElCards'
import SomeImg from './SomeImg'
import CntList from './CntList'

const Home = () => {
    return (
        <View style={styles.home}>
            <FlatCards />
            <ElCards />
            <SomeImg />
            <CntList />
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    home: {
        flex: 1,
        height: '100%',
        width: '100%',
        backgroundColor: '#eae0aec9',
    }

})