import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, PermanentMarker_400Regular } from '@expo-google-fonts/permanent-marker';
import { LinearGradient } from 'expo-linear-gradient';
import { API_BASE, API_URL } from './config';

const usarDriverNativo = Platform.OS !== 'web';

const logo = require('./assets/akame.jpg');

function CardPersonagem({ personagem, indice, largura }) {
  const opacidade = useRef(new Animated.Value(0)).current;
  const escala = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidade, {
        toValue: 1,
        duration: 450,
        delay: indice * 80,
        useNativeDriver: usarDriverNativo,
      }),
      Animated.spring(escala, {
        toValue: 1,
        delay: indice * 80,
        useNativeDriver: usarDriverNativo,
      }),
    ]).start();
  }, [escala, indice, opacidade]);

  const pressionar = () => {
    Animated.sequence([
      Animated.timing(escala, {
        toValue: 0.96,
        duration: 90,
        useNativeDriver: usarDriverNativo,
      }),
      Animated.spring(escala, {
        toValue: 1,
        useNativeDriver: usarDriverNativo,
      }),
    ]).start();
  };

  return (
    <Pressable onPress={pressionar} style={{ width: largura }}>
      <Animated.View
        style={[
          styles.card,
          {
            width: largura,
            opacity: opacidade,
            transform: [{ scale: escala }],
          },
        ]}
      >
        <Image
          source={{ uri: `${API_BASE}${personagem.imagem}` }}
          style={[
            styles.cardFoto,
            {
              height: Math.round(largura * 1.05),
              objectFit: 'cover',
              objectPosition: 'center top',
            },
          ]}
          resizeMode="cover"
        />
        <Text style={styles.personagem}>{personagem.nome}</Text>
      </Animated.View>
    </Pressable>
  );
}

export default function App() {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [fonteCarregada] = useFonts({
    PermanentMarker_400Regular,
  });
  const { width } = useWindowDimensions();
  const colunas = width >= 980 ? 3 : width >= 700 ? 2 : 1;
  const espaco = 16;
  const margem = 12;
  const larguraCard = Math.floor((width - margem * 2 - espaco * (colunas - 1)) / colunas);

  useEffect(() => {
    fetch(API_URL)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Nao foi possivel carregar os personagens.');
        }

        return resposta.json();
      })
      .then((dados) => setPersonagens(dados))
      .catch(() => setErro('Nao foi possivel carregar os personagens.'))
      .finally(() => setCarregando(false));
  }, []);

  if (!fonteCarregada) {
    return (
      <View style={styles.carregandoFonte}>
        <ActivityIndicator color="#ffffff" size="large" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#ec0c32', '#d42b2b', '#000000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.tela}
    >
      <SafeAreaView style={styles.areaSegura}>
        <StatusBar style="light" />
        <ScrollView contentContainerStyle={styles.conteudo}>
          <View style={styles.navbar}>
            <Pressable style={styles.navItem}>
              <Text style={styles.navLink}>Personagens</Text>
            </Pressable>
            <Pressable style={styles.navItem}>
              <Text style={styles.navLink}>História</Text>
            </Pressable>
            <Pressable style={styles.navItem}>
              <Text style={styles.navLink}>Contato</Text>
            </Pressable>
          </View>

          <Text style={styles.titulo}>Akame Ga Kill</Text>

          <View style={styles.logoArea}>
            <Image source={logo} style={styles.logo} resizeMode="cover" />
          </View>

          <Text style={styles.subtitulo}>Historia de Akame Ga Kill.</Text>
          <Text style={styles.texto}>
            Originalmente vendida para o Império junto com sua irmã Kurome para ser treinada como assassina,
            Akame acabou desertando para os rebeldes quando foi enviada para assassinar o General Najenda,
            o líder do Night Raid, e se juntou a eles para derrubar a monarquia corrupta. O aniversário dela é 21 de
            julho.
          </Text>

          <Text style={styles.titulo}>Personagens</Text>

          {carregando && <ActivityIndicator color="#ffffff" size="large" />}
          {erro ? <Text style={styles.erro}>{erro}</Text> : null}

          <View style={styles.grade}>
            {personagens.map((personagem, indice) => (
              <CardPersonagem
                key={personagem.id}
                personagem={personagem}
                indice={indice}
                largura={larguraCard}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  areaSegura: {
    flex: 1,
  },
  conteudo: {
    paddingBottom: 32,
  },
  carregandoFonte: {
    flex: 1,
    backgroundColor: '#8b0000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  navItem: {
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  navLink: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
  },
  titulo: {
    color: '#ffffff',
    fontFamily: 'PermanentMarker_400Regular',
    fontSize: 36,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  logoArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  logo: {
    width: '100%',
    height: 220,
    borderRadius: 120,
  },
  subtitulo: {
    color: '#ffffff',
    fontFamily: 'PermanentMarker_400Regular',
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 12,
  },
  texto: {
    color: 'rgba(241, 248, 229, 0.85)',
    fontSize: 14,
    lineHeight: 22,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  grade: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  card: {
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  cardFoto: {
    width: '100%',
  },
  personagem: {
    color: '#ffffff',
    fontFamily: 'PermanentMarker_400Regular',
    fontSize: 26,
    textAlign: 'center',
    paddingVertical: 16,
  },
  erro: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
});
