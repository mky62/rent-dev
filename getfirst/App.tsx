import { ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Home from './components/Home'


const App = () => {
  return (
    <SafeAreaProvider >
      <SafeAreaView  >
        <ScrollView>
          <Home />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default App