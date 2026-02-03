import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { JSX, PropsWithChildren, useState } from 'react'
import { ImageSourcePropType } from 'react-native'

import DiceOne from '../assets/one.png'
import DiceTwo from '../assets/two.png'
import DiceThree from '../assets/three.png'
import DiceFour from '../assets/four.png'
import DiceFive from '../assets/five.png'
import DiceSix from '../assets/six.png'

type DiceProps = PropsWithChildren<{
  imageUrl: ImageSourcePropType
}>

const Dice = ({ imageUrl }: DiceProps): JSX.Element => {
  return (
    <View>
      <Image style={styles.diceImage} source={imageUrl} />
    </View>
  )
}

const Game = () => {
  const [diceImage, setDiceImage] = useState<ImageSourcePropType>(DiceOne)

  const rollDice = () => {
    let randomNumber = Math.floor(Math.random() * 6) + 1;

    switch (randomNumber) {
      case 1:
        setDiceImage(DiceOne)
        break;
      case 2:
        setDiceImage(DiceTwo)
        break;
      case 3:
        setDiceImage(DiceThree)
        break;
      case 4:
        setDiceImage(DiceFour)
        break;
      case 5:
        setDiceImage(DiceFive)
        break;
      case 6:
        setDiceImage(DiceSix)
        break;
    }
  }

  return (
    <View style={styles.GameBox}>
      <Dice imageUrl={diceImage} />
      <TouchableOpacity onPress={rollDice} style={styles.rollDiceBtn}>
        <Text>Roll Dice</Text>
      </TouchableOpacity>
    </View>

  )
}

export default Game

const styles = StyleSheet.create({
  diceImage: {
    width: 200,
    height: 200,
  },
  GameBox: {
    flex: 1,
    backgroundColor: '#222222ff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  rollDiceBtn: {
    padding: 10,
    backgroundColor: '#ea3333ff',
    borderRadius: 10,
    marginTop: 20,
  }
})