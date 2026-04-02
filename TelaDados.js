// TelaDados.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Image, 
  SafeAreaView, 
  Alert 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';

export default function TelaDados() {
  const navigation = useNavigation();
  const COR_PRINCIPAL = '#276AC2';

  const [fotoUri, setFotoUri] = useState(null);
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [endereco, setEndereco] = useState('');
  const [email, setEmail] = useState('');
  const [escolaridade, setEscolaridade] = useState('');
  const [experiencias, setExperiencias] = useState('');

  // Aplicar máscara no CPF automaticamente
  const aplicarMascaraCPF = (texto) => {
    // Remove tudo que não for número
    let numeros = texto.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    numeros = numeros.substring(0, 11);

    // Aplica a máscara: 000.000.000-00
    if (numeros.length <= 3) {
      return numeros;
    } else if (numeros.length <= 6) {
      return numeros.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    } else if (numeros.length <= 9) {
      return numeros.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    } else {
      return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
    }
  };

  // Validação de CPF (apenas os 11 números)
  const validarCPF = (cpfComMascara) => {
    const cpf = cpfComMascara.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(cpf[i]) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf[9])) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(cpf[i]) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf[10]);
  };

  // Validação de Email
  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Validação de Data de Nascimento (idade >= 16 anos)
  const validarDataNascimento = (dataStr) => {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!regex.test(dataStr)) return { valido: false, mensagem: "Formato inválido. Use DD/MM/AAAA" };

    const [dia, mes, ano] = dataStr.split('/').map(Number);
    const data = new Date(ano, mes - 1, dia);
    
    if (data.getFullYear() !== ano || data.getMonth() + 1 !== mes || data.getDate() !== dia) {
      return { valido: false, mensagem: "Data inválida" };
    }

    const hoje = new Date();
    let idade = hoje.getFullYear() - data.getFullYear();
    const mesAtual = hoje.getMonth() - data.getMonth();
    
    if (mesAtual < 0 || (mesAtual === 0 && hoje.getDate() < data.getDate())) {
      idade--;
    }

    if (idade < 16) {
      return { valido: false, mensagem: `Você deve ter no mínimo 16 anos (idade atual: ${idade} anos)` };
    }

    return { valido: true };
  };

  const selecionarFoto = async () => {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissao.status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à sua galeria para selecionar a foto.');
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      setFotoUri(resultado.assets[0].uri);
    }
  };

  const irParaConfirmacao = () => {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Nome completo é obrigatório.');
      return;
    }
    if (!validarCPF(cpf)) {
      Alert.alert('CPF Inválido', 'Por favor, digite um CPF válido.');
      return;
    }
    if (!validarEmail(email)) {
      Alert.alert('E-mail Inválido', 'Por favor, digite um e-mail válido.');
      return;
    }

    const validacaoData = validarDataNascimento(dataNascimento);
    if (!validacaoData.valido) {
      Alert.alert('Data de Nascimento Inválida', validacaoData.mensagem);
      return;
    }

    if (!telefone.trim() || !escolaridade.trim()) {
      Alert.alert('Atenção', 'Telefone e Nível de Escolaridade são obrigatórios.');
      return;
    }

    navigation.navigate('TelaConfirmacao', {
      dados: {
        fotoUri,
        nome: nome.trim(),
        cpf,
        dataNascimento,
        telefone,
        linkedin,
        endereco,
        email: email.trim().toLowerCase(),
        escolaridade: escolaridade.trim(),
        experiencias,
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.titulo, { color: COR_PRINCIPAL }]}>Cadastro de Currículo</Text>

        {/* Foto de Perfil */}
        <TouchableOpacity style={styles.fotoContainer} onPress={selecionarFoto}>
          {fotoUri ? (
            <Image source={{ uri: fotoUri }} style={[styles.fotoPerfil, { borderColor: COR_PRINCIPAL }]} />
          ) : (
            <View style={[styles.fotoPlaceholder, { borderColor: COR_PRINCIPAL }]}>
              <Text style={styles.textoPlaceholder}>Adicionar Foto{'\n'}de Perfil</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Nome Completo *</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Seu nome completo" />

        <Text style={styles.label}>CPF * </Text>
        <TextInput 
          style={styles.input} 
          value={cpf} 
          onChangeText={(texto) => setCpf(aplicarMascaraCPF(texto))}
          placeholder="000.000.000-00" 
          keyboardType="numeric" 
          maxLength={14}
        />

        <Text style={styles.label}>Data de Nascimento *</Text>
        <TextInput 
          style={styles.input} 
          value={dataNascimento} 
          onChangeText={setDataNascimento} 
          placeholder="DD/MM/AAAA" 
          keyboardType="phone-pad"
          maxLength={10}
        />

        <Text style={styles.label}>Telefone *</Text>
        <TextInput 
          style={styles.input} 
          value={telefone} 
          onChangeText={setTelefone} 
          placeholder="(00) 00000-0000" 
          keyboardType="phone-pad" 
        />

        <Text style={styles.label}>LinkedIn (opcional)</Text>
        <TextInput style={styles.input} value={linkedin} onChangeText={setLinkedin} placeholder="https://linkedin.com/in/seu-perfil" />

        <Text style={styles.label}>Endereço *</Text>
        <TextInput style={styles.input} value={endereco} onChangeText={setEndereco} placeholder="Rua, Número - bairro - cidade - Estado" />

        <Text style={styles.label}>E-mail *</Text>
        <TextInput 
          style={styles.input} 
          value={email} 
          onChangeText={setEmail} 
          placeholder="seuemail@email.com" 
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Nível de Escolaridade *</Text>
        <TextInput style={styles.input} value={escolaridade} onChangeText={setEscolaridade} placeholder="Ex: Ensino Superior Completo" />

        <Text style={styles.label}>Experiências Profissionais (opcional)</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          value={experiencias} 
          onChangeText={setExperiencias} 
          placeholder="Descreva suas experiências anteriores..." 
          multiline 
          numberOfLines={4} 
        />

        <TouchableOpacity 
          style={[styles.botao, { backgroundColor: COR_PRINCIPAL }]} 
          onPress={irParaConfirmacao}
        >
          <Text style={styles.textoBotao}>Continuar para Confirmação</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  fotoContainer: { alignSelf: 'center', marginBottom: 25 },
  fotoPerfil: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
  },
  fotoPlaceholder: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
  },
  textoPlaceholder: { 
    color: '#666', 
    textAlign: 'center', 
    fontSize: 16 
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  botao: {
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