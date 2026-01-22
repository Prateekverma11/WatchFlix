import React from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen(): JSX.Element {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Text style={{ fontSize:28, fontWeight:'700' }}>WatchFlix — TEST SCREEN</Text>
      <Text style={{ marginTop:12 }}>If you see this, App.tsx is being used.</Text>
    </View>
  );
}
