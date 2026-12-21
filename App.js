import React,{useState} from 'react';
import{View,Text,Image,TouchableOpacity,StyleSheet,FlatList}from'react-native';
const v=[
{id:'1',u:'@pawsandplay',d:'Este perrito es elite 🐶',img:'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800'},
{id:'2',u:'@gatito_lima',d:'Mi gato cuando ve comida 😹',img:'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800'},
{id:'3',u:'@firulais_pe',d:'Firulais aprendió a dar la pata 🐾',img:'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800'}];
export default function App(){
const[like,setLike]=useState(false);
return(<View style={s.c}>
<Text style={s.logo}>PexTok 🐾</Text>
<FlatList data={v} keyExtractor={i=>i.id} pagingEnabled renderItem={({item})=>(
<View style={s.card}>
<Image source={{uri:item.img}} style={s.img}/>
<Text style={s.user}>{item.u} ✅</Text>
<Text style={s.desc}>{item.d}</Text>
<TouchableOpacity onPress={()=>setLike(!like)}>
<Text style={{fontSize:35}}>{like?'❤️':'🤍'}</Text>
</TouchableOpacity>
</View>)}/>
<Text style={s.nav}>🏠 Inicio   🔍 Buscar   ＋   💬 Inbox   👤 Perfil</Text>
</View>);}
const s=StyleSheet.create({
c:{flex:1,backgroundColor:'#000',paddingTop:40},
logo:{color:'#A855F7',fontSize:32,fontWeight:'bold',textAlign:'center'},
card:{height:550,padding:15},
img:{width:'100%',height:420,borderRadius:20},
user:{color:'#fff',fontSize:20,fontWeight:'bold',marginTop:10},
desc:{color:'#fff',fontSize:16},
nav:{color:'#fff',textAlign:'center',padding:15}});
