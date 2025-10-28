import 'react-native-gesture-handler';
import * as React from 'react';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Picker } from '@react-native-picker/picker';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

/** ----------------- TELAS BÁSICAS (TABS) ----------------- **/

function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'https://picsum.photos/seed/rnlogo/300/120' }}
        style={styles.banner}
        resizeMode="cover"
      />
      <Text style={styles.title}>App Híbrido de Navegação</Text>
      <Text style={styles.paragraph}>
        Este protótipo demonstra o uso combinado de <Text style={styles.bold}>Stack</Text>,{' '}
        <Text style={styles.bold}>Drawer</Text> e <Text style={styles.bold}>Tab</Text> Navigation,
        além de componentes essenciais da disciplina.
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Formulários')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardTitle}>Ir para os Formulários</Text>
        <Text style={styles.cardDesc}>Calculadora + Cadastro de Aluno</Text>
      </TouchableOpacity>

      <View style={{ height: 16 }} />

      <TouchableOpacity
        style={[styles.card, styles.cardSecondary]}
        onPress={() => navigation.navigate('Sobre')}
        activeOpacity={0.8}
      >
        <Text style={styles.cardTitle}>Sobre o App</Text>
        <Text style={styles.cardDesc}>Contexto simulado institucional</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function FormsScreen({ navigation }) {
  // -------- Formulário 1: Calculadora --------
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [operacao, setOperacao] = useState('somar');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const a = parseFloat(n1);
    const b = parseFloat(n2);
    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Aviso', 'Preencha os dois números.');
      return;
    }
    if (operacao === 'dividir' && b === 0) {
      Alert.alert('Erro', 'Divisão por zero não permitida.');
      return;
    }
    let r = 0;
    switch (operacao) {
      case 'somar':
        r = a + b;
        break;
      case 'subtrair':
        r = a - b;
        break;
      case 'multiplicar':
        r = a * b;
        break;
      case 'dividir':
        r = a / b;
        break;
    }
    setResultado(r);
  };

  // -------- Formulário 2: Cadastro de Aluno --------
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');
  const [curso, setCurso] = useState('ads');

  const salvarAluno = () => {
    if (!nome.trim() || !matricula.trim()) {
      Alert.alert('Aviso', 'Preencha nome e matrícula.');
      return;
    }
    navigation.navigate('AlunoDetalhes', {
      aluno: { nome, matricula, curso },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Formulários</Text>

      {/* ---------- FORM 1: CALCULADORA ---------- */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>Calculadora</Text>

        <Text style={styles.label}>Número 1</Text>
        <TextInput
          style={styles.input}
          value={n1}
          onChangeText={setN1}
          keyboardType="numeric"
          placeholder="Ex.: 12.5"
        />

        <Text style={styles.label}>Número 2</Text>
        <TextInput
          style={styles.input}
          value={n2}
          onChangeText={setN2}
          keyboardType="numeric"
          placeholder="Ex.: 3"
        />

        <Text style={styles.label}>Operação</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={operacao} onValueChange={setOperacao}>
            <Picker.Item label="Somar" value="somar" />
            <Picker.Item label="Subtrair" value="subtrair" />
            <Picker.Item label="Multiplicar" value="multiplicar" />
            <Picker.Item label="Dividir" value="dividir" />
          </Picker>
        </View>

        <View style={styles.row}>
          <View style={styles.rowItem}>
            <Button title="Calcular" onPress={calcular} />
          </View>
          <View style={styles.rowItem}>
            <TouchableOpacity style={styles.btnGhost} onPress={() => { setN1(''); setN2(''); setResultado(null); }}>
              <Text style={styles.btnGhostText}>Limpar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.result}>
          Resultado: <Text style={styles.bold}>{resultado ?? '--'}</Text>
        </Text>
      </View>

      {/* ---------- FORM 2: CADASTRO ALUNO ---------- */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>Cadastro de Aluno</Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Ex.: Maria Silva"
        />

        <Text style={styles.label}>Matrícula</Text>
        <TextInput
          style={styles.input}
          value={matricula}
          onChangeText={setMatricula}
          keyboardType="numeric"
          placeholder="Ex.: 20251234"
        />

        <Text style={styles.label}>Curso</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={curso} onValueChange={setCurso}>
            <Picker.Item label="ADS" value="ads" />
            <Picker.Item label="Eng. Software" value="es" />
            <Picker.Item label="Sistemas de Informação" value="si" />
          </Picker>
        </View>

        <Button title="Salvar" onPress={salvarAluno} />
      </View>
    </ScrollView>
  );
}

function SobreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'https://picsum.photos/seed/institution/600/200' }}
        style={styles.bannerWide}
        resizeMode="cover"
      />
      <Text style={styles.title}>Sobre</Text>
      <Text style={styles.paragraph}>
        App institucional fictício para demonstrar navegações combinadas e componentes essenciais.
      </Text>
      <Text style={styles.paragraph}>
        Use o menu lateral (Drawer) para acessar Ajuda, as abas inferiores (Tabs) para trocar de tela e a pilha (Stack) para detalhes.
      </Text>
    </ScrollView>
  );
}

/** ----------------- TELAS DE DETALHE (STACK) ----------------- **/

function AlunoDetalhesScreen({ route }) {
  const { aluno } = route.params || {};
  return (
    <View style={[styles.container, { alignItems: 'flex-start' }]}>
      <Text style={styles.title}>Aluno salvo</Text>
      <Text style={styles.detail}><Text style={styles.bold}>Nome:</Text> {aluno?.nome}</Text>
      <Text style={styles.detail}><Text style={styles.bold}>Matrícula:</Text> {aluno?.matricula}</Text>
      <Text style={styles.detail}><Text style={styles.bold}>Curso:</Text> {aluno?.curso?.toUpperCase()}</Text>
    </View>
  );
}

function AjudaScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Ajuda</Text>
      <Text style={styles.paragraph}>
        • Drawer abre pelo ícone no topo esquerdo.{'\n'}
        • Abas inferiores: Home, Formulários, Sobre.{'\n'}
        • Stack: ao salvar o aluno, você navega para a tela de detalhes.
      </Text>
    </ScrollView>
  );
}

/** ----------------- NAVEGAÇÕES ----------------- **/

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Formulários" component={FormsScreen} />
      <Tab.Screen name="Sobre" component={SobreScreen} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator>
      {/* Tabs como tela raiz do Stack */}
      <Stack.Screen
        name="Tabs"
        component={Tabs}
        options={{ headerShown: false }}
      />
      {/* Telas empilhadas (detalhes) */}
      <Stack.Screen
        name="AlunoDetalhes"
        component={AlunoDetalhesScreen}
        options={{ title: 'Detalhes do Aluno' }}
      />
    </Stack.Navigator>
  );
}

function RootDrawer() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: true }}>
      <Drawer.Screen
        name="App"
        component={AppStack}
        options={{ title: 'App (Tabs + Stack)' }}
      />
      <Drawer.Screen
        name="Ajuda"
        component={AjudaScreen}
      />
    </Drawer.Navigator>
  );
}

/** ----------------- APP ----------------- **/

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#ffffff',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <RootDrawer />
    </NavigationContainer>
  );
}

/** ----------------- ESTILOS ----------------- **/

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  banner: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 16,
  },
  bannerWide: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  bold: {
    fontWeight: '700',
  },
  paragraph: {
    textAlign: 'center',
    fontSize: 15,
    color: '#333',
    marginBottom: 12,
  },
  card: {
    width: '100%',
    backgroundColor: '#0a8b6f',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardSecondary: {
    backgroundColor: '#233239',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  cardDesc: {
    color: '#e7f5f1',
    marginTop: 4,
  },
  form: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d9e3df',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d9e3df',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#d9e3df',
    borderRadius: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  rowItem: { flex: 1 },
  btnGhost: {
    borderWidth: 1,
    borderColor: '#0a8b6f',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnGhostText: {
    color: '#0a8b6f',
    fontWeight: '700',
  },
  result: {
    marginTop: 12,
    fontSize: 16,
  },
  detail: {
    fontSize: 16,
    marginBottom: 6,
  },
});