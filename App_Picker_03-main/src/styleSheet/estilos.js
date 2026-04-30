import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#f5f5aa',
    },

    // Cabecalho
    cabecalho: {
        backgroundColor: '#f5f5aa',
        paddingTop: 50,
        paddingBottom: 20,
        alignItems: 'center',
    },
    cabTitulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },

    // Conteudo
    conteudo: {
        flex: 1,
        backgroundColor: '#f5f5aa',
        paddingTop: 20,
        paddingHorizontal: 20,
    },
    inputNome: {
        width: '100%',
        height: 45,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: '#f5f5aa',
        paddingHorizontal: 12,
        fontSize: 15,
        borderRadius: 4,
        marginBottom: 10,
    },
    textoConteudo: {
        alignSelf: 'flex-start',
        fontSize: 15,
        color: '#333',
        marginBottom: 4,
    },
    pickerContainer: {
        width: '100%',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        marginBottom: 10,
        justifyContent: 'center',
    },
    picker: {
        width: '100%',
        height: 45,
    },
    imagemLanche: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
        marginVertical: 10,
        alignSelf: 'center',
    },
    botao: {
        backgroundColor: '#2ecc71',
        paddingVertical: 12,
        paddingHorizontal: 50,
        borderRadius: 6,
        marginTop: 10,
        marginBottom: 10,
        alignSelf: 'center',
    },
    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    resultado: {
        marginTop: 8,
        alignItems: 'center',
    },
    textoResultado: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        lineHeight: 22,
    },
});

export { estilos };
