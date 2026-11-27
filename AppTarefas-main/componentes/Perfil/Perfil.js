import AsyncStorage from '@react-native-async-storage/async-storage'

import { useEffect, useState } from "react";
import { Text, View, StyleSheet, ScrollView, Image } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Perfil() {
    const [nome, setNome] = useState('');
    const [id, setId] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [cargo, setCargo] = useState('');
    const [departamento, setDepartamento] = useState('');
    const [especialidade, setEspecialidade] = useState('');
    const [foto, setFoto] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [updatedAt, setUpdatedAt] = useState('');

    const carregarDados = async() => {
        const usuarioStorage = await AsyncStorage.getItem('usuario')

        if(usuarioStorage){
            const usuario = JSON.parse(usuarioStorage)
            const user = usuario.responsavel;

            setId(user.id)
            setNome(user.nome)
            setEmail(user.email)
            setTelefone(user.telefone)
            setCargo(user.cargo)
            setDepartamento(user.departamento)
            setEspecialidade(user.especialidade)
            setFoto(user.foto)
            setCreatedAt(user.createdAt)
            setUpdatedAt(user.updatedAt)
        }else{
            console.log("Erro ao buscar dados do Storage")
        }
    }
    
    useEffect(()=>{
        carregarDados();
    },[])

    const formatarData = (dataString) => {
        if (!dataString) return "Não informada";
        
        try {
            const data = new Date(dataString);
            if (isNaN(data.getTime())) return dataString;

            return new Intl.DateTimeFormat('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }).format(data);
        } catch (error) {
            return dataString;
        }
    };

    return (
        <SafeAreaView style={estilo.safeArea} edges={['top']}>
           {/* <View style={estilo.topo}>
                <Text style={estilo.textoTopo}>Meu Perfil</Text>
                <TouchableOpacity style={estilo.botaoConfig}>
                    <Ionicons name="settings-outline" size={22} color="#ffffff" />
                </TouchableOpacity>
            </View>
*/}
            <ScrollView contentContainerStyle={estilo.conteudoScroll}>
                <View style={estilo.cartaoDetalhes}>
                    <View style={estilo.cabecalhoCard}>
                        <Text style={estilo.numeroId}>ID do Usuário: #{id}</Text>
                    </View>
                    
                    <View style={estilo.containerPerfilTopo}>
                        {foto ? (
                            <Image source={{ uri: foto }} style={estilo.fotoAvatar} />
                        ) : (
                            <View style={estilo.avatarPlaceholder}>
                                <Text style={estilo.textoAvatar}>
                                    {nome ? nome.substring(0, 2).toUpperCase() : 'US'}
                                </Text>
                            </View>
                        )}
                        <View style={estilo.infoNomeContainer}>
                            <Text style={estilo.titulo}>{nome}</Text>
                            <Text style={estilo.subtituloCargo}>{cargo}</Text>
                        </View>
                    </View>
                    
                    <View style={estilo.blocoInfo}>
                        <Text style={estilo.label}>E-mail:</Text>
                        <Text style={estilo.valorDestaque}>{email}</Text>
                    </View>

                    <View style={estilo.linhaDupla}>
                        <View style={estilo.colunaInfo}>
                            <Text style={estilo.label}>Telefone:</Text>
                            <Text style={estilo.valorDestaque}>{telefone}</Text>
                        </View>
                        <View style={estilo.colunaInfo}>
                            <Text style={estilo.label}>Departamento:</Text>
                            <Text style={estilo.valorDestaque}>{departamento}</Text>
                        </View>
                    </View>

                    <View style={estilo.blocoInfo}>
                        <Text style={estilo.label}>Especialidade:</Text>
                        <Text style={estilo.valorDestaque}>{especialidade}</Text>
                    </View>

                    <View style={estilo.containerDatas}>
                        <Text style={estilo.data}>Conta criada em: {formatarData(createdAt)}</Text>
                        <Text style={estilo.data}>Ultima atualização: {formatarData(updatedAt)}</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const estilo = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f2f4f7', // Alterado para o mesmo tom do fundo geral da tela
    },
    topo: {
        width: '100vw', // Ou 100%
        backgroundColor: '#2563eb',
        paddingVertical: 18,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center', // Mude para 'space-between' caso queira alinhar o botÃ£o de configuraÃ§Ã£o Ã  direita
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },
    textoTopo: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    botaoConfig: {
        position: 'absolute',
        right: 16,
        padding: 4,
    },
    conteudoScroll: {
        padding: 16,
        paddingBottom: 30,
        alignItems: 'center',
        backgroundColor: '#f2f4f7',
        flexGrow: 1,
    },
    cartaoDetalhes: {
        width: '100%',
        maxWidth: 500,
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 20,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cabecalhoCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    numeroId: {
        fontSize: 12,
        color: '#6b7280',
        fontWeight: '600',
    },
    containerPerfilTopo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
        paddingBottom: 15,
        gap: 12,
    },
    fotoAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    avatarPlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#dbeafe',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoAvatar: {
        color: '#1e40af',
        fontWeight: 'bold',
        fontSize: 18,
    },
    infoNomeContainer: {
        flex: 1,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    subtituloCargo: {
        fontSize: 14,
        color: '#4b5563',
        fontWeight: '500',
        marginTop: 2,
    },
    blocoInfo: {
        marginBottom: 12,
    },
    linhaDupla: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        gap: 10,
    },
    colunaInfo: {
        flex: 1,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#9ca3af',
        marginBottom: 2,
        textTransform: 'uppercase',
    },
    valorDestaque: {
        fontSize: 15,
        color: '#111827',
        fontWeight: '500',
        lineHeight: 20,
    },
    containerDatas: {
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#f3f4f6',
        paddingTop: 12,
        gap: 4,
    },
    data: {
        fontSize: 12,
        color: '#9ca3af',
    },
});