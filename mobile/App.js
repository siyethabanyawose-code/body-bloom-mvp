import 
React,{useState}from'react';import{SafeAreaView,Text,Button}from'react-native';
export default function App(){const[screen,set]=useState('home');
return(<SafeAreaView 
style={{flex:1,justifyContent:'center',alignItems:'center'}}>
<Text>Welcome to Body Bloom MVP</Text>
<Button title="Tap me" onPress={()=>set('done')}/>
<Text>{screen==='done'?'You did it 🎉':''}</Text></SafeAreaView>);}
