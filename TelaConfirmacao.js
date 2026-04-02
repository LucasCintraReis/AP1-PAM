import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView, 
  Alert 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function TelaConfirmacao({ route }) {
  const navigation = useNavigation();
  const { dados } = route.params;

  const confirmarCurriculo = () => {
    Alert.alert(
      'Currículo com sucesso!',
      'Seu currículo foi criado com sucesso.',
      [{ text: 'OK', onPress: () => navigation.navigate('TelaDados') }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {dados.fotoUri ? (
          <Image source={{ uri: dados.fotoUri }} style={styles.fotoGrande} />
        ) : (
          <View style={styles.semFoto}>
            <Text style={styles.textoSemFoto}>Sem foto de perfil</Text>
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.nome}>{dados.nome}</Text>

          <Text style={styles.campo}><Text style={styles.labelCampo}>CPF: </Text>{dados.cpf}</Text>
          <Text style={styles.campo}><Text style={styles.labelCampo}>Data de Nascimento: </Text>{dados.dataNascimento}</Text>
          <Text style={styles.campo}><Text style={styles.labelCampo}>Telefone: </Text>{dados.telefone}</Text>
          <Text style={styles.campo}><Text style={styles.labelCampo}>E-mail: </Text>{dados.email}</Text>
          
          {dados.linkedin ? <Text style={styles.campo}><Text style={styles.labelCampo}>LinkedIn: </Text>{dados.linkedin}</Text> : null}
          {dados.endereco ? <Text style={styles.campo}><Text style={styles.labelCampo}>Endereço: </Text>{dados.endereco}</Text> : null}
          
          <Text style={styles.campo}><Text style={styles.labelCampo}>Escolaridade: </Text>{dados.escolaridade}</Text>

          {dados.experiencias ? (
            <>
              <Text style={styles.subtitulo}>Experiências Profissionais</Text>
              <Text style={styles.experiencias}>{dados.experiencias}</Text>
            </>
          ) : null}

          <TouchableOpacity style={styles.botaoConfirmar} onPress={confirmarCurriculo}>
            <Text style={styles.textoBotao}>✅ Confirmar Currículo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  scroll: { paddingBottom: 80 },
  fotoGrande: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  semFoto: {
    height: 280,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSemFoto: { fontSize: 18, color: '#666' },
  infoContainer: { padding: 20 },
  nome: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222',
    marginBottom: 20,
  },
  campo: {
    fontSize: 17,
    marginVertical: 8,
    lineHeight: 24,
  },
  labelCampo: {
    fontWeight: 'bold',
    color: '#276AC2',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#276AC2',
    marginTop: 25,
    marginBottom: 10,
  },
  experiencias: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  botaoConfirmar: {
    backgroundColor: '#276AC2',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 40,
  },
  textoBotao: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});