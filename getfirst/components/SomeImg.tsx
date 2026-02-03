import React from 'react'
import { StyleSheet, Text, View, Image, Pressable } from 'react-native'

const SomeImg = () => {
    const onImagePress = () => {
        console.log('Image pressed')
    }

    return (
        <View>
            <Text style={styles.headingText}>SomeImg</Text>

            <View style={styles.card}>
                <Pressable onPress={onImagePress}>
                    {({ pressed }) => (
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1768981931384-8f8f170043b3?w=900&auto=format&fit=crop&q=60',
                            }}
                            style={[
                                styles.cardImage,
                                pressed && styles.imagePressed,
                            ]}
                        />
                    )}
                </Pressable>

                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Hello</Text>
                    <Text style={styles.cardLabel}>Hello</Text>
                    <Text style={styles.cardFooter}>Tap image</Text>
                </View>
            </View>
        </View>
    )
}

export default SomeImg

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 10,
    },
    card: {
        width: 300,
        borderRadius: 10,
        backgroundColor: 'white',
        margin: 10,
        overflow: 'hidden',
        elevation: 5,
    },
    cardImage: {
        height: 200,
        width: '100%',
    },
    imagePressed: {
        opacity: 0.5,
    },
    cardBody: {
        padding: 12,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    cardLabel: {
        fontSize: 14,
    },
    cardFooter: {
        fontSize: 12,
        color: '#666',
    },
})

// import { StyleSheet, Text, View, Image } from 'react-native'
// import React from 'react'

// const SomeImg = () => {
//     return (
//         <View>
//             <Text style={styles.headingText}>SomeImg</Text>

//             <View style={styles.card}>
//                 <Image
//                     source={{
//                         uri: 'https://images.unsplash.com/photo-1768981931384-8f8f170043b3?w=900&auto=format&fit=crop&q=60',
//                     }}
//                     style={styles.cardImage}
//                 />

//                 <View style={styles.cardBody}>
//                     <Text style={styles.cardTitle}>
//                         Some Random Title
//                     </Text>
//                     <Text style={styles.cardLabel}>
//                         Some Random Label
//                     </Text>
//                     <Text style={styles.cardFooter}>
//                         Some Random Footer
//                     </Text>
//                 </View>
//             </View>
//         </View>
//     )
// }

// export default SomeImg

// const styles = StyleSheet.create({
//     headingText: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         paddingHorizontal: 10,
//     },
//     card: {
//         width: 300,
//         height: 300,
//         borderRadius: 10,
//         backgroundColor: 'white',
//         margin: 10,
//     },
//     cardImage: {
//         height: 200,
//         width: 300,
//     },
//     cardBody: {
//         flex: 1,
//         padding: 12,
//     },
//     cardTitle: {
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
//     cardLabel: {
//         fontSize: 14,
//     },
//     cardFooter: {
//         fontSize: 12,
//         color: '#666',
//     },
// })