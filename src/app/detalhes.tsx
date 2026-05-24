import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { clientes } from "../data/clientes";

export default function Detalhes() {
  const { id } = useLocalSearchParams();

  const cliente = clientes.find((item) => item.id === id);

  if (!cliente) {
    return (
      <View style={styles.container}>
        <Text>Cliente não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: cliente.imagem }} style={styles.heroImage} />

      <View style={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Detalhes do Cliente</Text>

        <View style={styles.card}>
          <Text style={styles.modelo}>{cliente.modelo}</Text>
          <Text style={styles.text}>Ano: {cliente.ano}</Text>
          <Text style={styles.text}>Quilometragem: {cliente.km} km</Text>
          <Text style={styles.text}>Última revisão: {cliente.ultimaRevisao}</Text>
          <Text style={styles.text}>Garantia: {cliente.garantia}</Text>
          <Text style={styles.risco}>Risco de abandono: {cliente.risco}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Motivo do risco</Text>
          <Text style={styles.text}>{cliente.motivo}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ação sugerida</Text>
          <Text style={styles.text}>{cliente.acao}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },

  heroImage: {
    width: "100%",
    height: 420,
  },

  content: {
    padding: 24,
    marginTop: -30,
    backgroundColor: "#F4F6FA",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  backButton: {
    marginBottom: 12,
  },

  backText: {
    color: "#0066FF",
    fontSize: 16,
    fontWeight: "bold",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0B2341",
    marginBottom: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },

  modelo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#0B2341",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0B2341",
  },

  text: {
    fontSize: 16,
    marginBottom: 8,
  },

  risco: {
    fontSize: 16,
    marginTop: 8,
    fontWeight: "bold",
    color: "#0066FF",
  },
});