import{View, Text, StyleSheet} from "react-native";

function Tela1(){
    return (
        <View style={estilo.componente}>
            <Text style={estilo.texto}>
                Primeiro Componente
            </Text>
        </View>
    )    
}
const estilo = StyleSheet.create(
    {
        componente: {
            backgroundColor: 'blue',
            width: '50%',
            height: '200px',
        },
        texto: {
            color:'white',
        }
    }
)
export default Tela1;