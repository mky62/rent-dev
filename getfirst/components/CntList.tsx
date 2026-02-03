import { StyleSheet, Text, View, Image, FlatList } from 'react-native'
import React from 'react'

const contacts = [
    {
        name: 'Abhishek',
        phone: '1234567890',
        email: 'abhishek@gmail.com',
        img: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400',
    },
    {
        name: 'John',
        phone: '1234567890',
        email: 'john@gmail.com',
        img: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400',
    },
    {
        name: 'Jane',
        phone: '1234567890',
        email: 'jane@gmail.com',
        img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    },
    {
        name: 'Mark',
        phone: '1234567890',
        email: 'mark@gmail.com',
        img: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400',
    },
]

const CntList = () => {
    return (
        <View style={styles.container}>
            <FlatList
                data={contacts}
                horizontal={true}
                keyExtractor={(item) => item.email}
                renderItem={({ item }) => (
                    <View style={styles.contact}>
                        <Image source={{ uri: item.img }} style={styles.img} />
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.phone}>{item.phone}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                    </View>
                )}
            />
        </View>
    )
}

export default CntList

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 10,
    },
    contact: {
        margin: 15,
        padding: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        alignItems: 'center',
    },
    img: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    phone: {
        fontSize: 16,
    },
    email: {
        fontSize: 14,
        color: '#555',
    },
})
