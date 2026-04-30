import React, { useState } from 'react';
import { View, Text, TextInput, TouchableHighlight, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { estilos } from './styleSheet/estilos';

const lanches = {
    Hamburguer: { label: 'Hambúrguer', imagem: require('../img/hamburguer.png') },
    HotDog:     { label: 'Hot Dog',    imagem: require('../img/hotdog.png') },
    Pizza:      { label: 'Pizza',      imagem: require('../img/pizza.png') },
};

function Conteudo() {
    const [nome, setNome] = useState('');
    const [lanche, setLanche] = useState('Hamburguer');
    const [observacao, setObservacao] = useState('');
    const [pedido, setPedido] = useState(null);

    function fazerPedido() {
        if (nome.trim() === '') return;
        setPedido({ nome, lanche, observacao });
    }

    return (
        <View style={estilos.conteudo}>

            <TextInput
                style={estilos.inputNome}
                placeholder="Digite seu nome"
                value={nome}
                onChangeText={setNome}
            />

            <Text style={estilos.textoConteudo}>Escolha seu lanche:</Text>
            <View style={estilos.pickerContainer}>
                <Picker
                    selectedValue={lanche}
                    style={estilos.picker}
                    onValueChange={(value) => setLanche(value)}
                >
                    <Picker.Item label="Hambúrguer" value="Hamburguer" />
                    <Picker.Item label="Hot Dog"    value="HotDog" />
                    <Picker.Item label="Pizza"      value="Pizza" />
                </Picker>
            </View>

            <Image
                source={lanches[lanche].imagem}
                style={estilos.imagemLanche}
            />

            <TextInput
                style={estilos.inputNome}
                placeholder="Observações (ex: sem cebola)"
                value={observacao}
                onChangeText={setObservacao}
            />

            <TouchableHighlight
                style={estilos.botao}
                underlayColor="#27ae60"
                onPress={fazerPedido}
            >
                <Text style={estilos.textoBotao}>Fazer Pedido</Text>
            </TouchableHighlight>

            {pedido && (
                <View style={estilos.resultado}>
                    <Text style={estilos.textoResultado}>Pedido de: {pedido.nome}</Text>
                    <Text style={estilos.textoResultado}>Lanche: {lanches[pedido.lanche].label}</Text>
                    <Text style={estilos.textoResultado}>Observação: {pedido.observacao}</Text>
                </View>
            )}

        </View>
    );
}

export default Conteudo;
