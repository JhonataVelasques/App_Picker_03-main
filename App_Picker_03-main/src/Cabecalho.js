import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <Text style={estilos.cabTitulo}>Lanchonete App</Text>
        </View>
    );
}

export default Cabecalho;
