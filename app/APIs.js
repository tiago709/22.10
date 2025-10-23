import { SafeAreaView } from "react-native-safe-area-context";
import { Button, StyleSheet, Text, TextInput, Image , View} from "react-native";
import { useState, useEffect } from "react";
import { router } from "expo-router";

async function getCep(cep){
    const resposta = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
        const payload = await resposta.json();
        return payload;
    }

export default function Cep() {
    const [cep, setCep] = useState('');
    const [cidade, setCidade] = useState('');
    const [uf, setUf] = useState('');
    const [estrada, setEstrada] = useState('');

    async function carregarCep(){
        const ceep = await getCep(cep);
        setCidade (ceep.city);
        setUf (ceep.state);
        setEstrada (ceep.street);
    }

    function limparFilme() {
    setCep("");
    }

    return (
        <SafeAreaView style={estilos.container}>
            <TextInput
                value={cep}
                onChangeText={setCep}
                keyboardType="numeric"
            />
            <Button style={estilos.titulo} title="Pesquisar" onPress={carregarCep}/>
            <Text></Text>
            <Text>{cidade}</Text>
            <Text>{uf}</Text>
            <Text>{estrada}</Text>

              <View style={estilos.rodape}>
                <Button title="Voltar" onPress={() => router.back()} />
                <Button title="Início" onPress={() => router.replace("/")} />
                <Button title="Limpar" onPress={() => limparFilme()} />
        
             </View>

        </SafeAreaView>
    );
}
    
  const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', 
    padding: 20,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },

   rodape: { 
    flexDirection: "row", 
    justifyContent: "space-between",
    marginTop: 24,
    },

});
