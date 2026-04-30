import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/Cabecalho';
import Conteudo from './src/Conteudo';

function App() {
    return (
        <View style={estilos.fundo}>
            <Cabecalho />
            <Conteudo />
        </View>
    );
}

export default App;
