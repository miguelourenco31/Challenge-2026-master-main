import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";

import { router } from "expo-router";
import { clientes } from "../data/clientes";

export default function Clientes() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Clientes e Veículos</Text>

      <FlatList
        data={clientes}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/detalhes",
                params: { id: item.id },
              })
            }
          >
            <Image source={item.imagem} style={styles.image} />

            <View
              style={[
                styles.badge,
                item.risco === "ALTO"
                  ? styles.alto
                  : item.risco === "MÉDIO"
                  ? styles.medio
                  : styles.baixo,
              ]}
            >
              <Text style={styles.badgeText}>{item.risco}</Text>
            </View>

            <Text style={styles.nome}>{item.nome}</Text>

            <Text style={styles.modelo}>{item.modelo}</Text>

            <Text style={styles.info}>KM: {item.km}</Text>
            <Text style={styles.info}>Ano: {item.ano}</Text>
            <Text style={styles.info}>Cidade: {item.cidade}</Text>
            <Text style={styles.info}>Telefone: {item.telefone}</Text>
            <Text style={styles.info}>E-mail: {item.email}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Ver detalhes</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B18",
    padding: 20,
  },

  backButton: {
    marginBottom: 14,
  },

  backText: {
    color: "#1D6BFF",
    fontSize: 18,
    fontWeight: "700",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 46,
    fontWeight: "900",
    marginBottom: 30,
  },

  row: {
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#07162E",
    width: "32%",
    borderRadius: 24,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#0D2A52",
  },

  image: {
    width: "100%",
    height: 170,
    borderRadius: 18,
    marginBottom: 16,
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 14,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
  },

  alto: {
    backgroundColor: "#FF3B30",
  },

  medio: {
    backgroundColor: "#FFC107",
  },

  baixo: {
    backgroundColor: "#28D764",
  },

  nome: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 6,
  },

  modelo: {
    color: "#A8B7CC",
    fontSize: 16,
    marginBottom: 14,
  },

  info: {
    color: "#D7E2F0",
    fontSize: 15,
    marginBottom: 8,
  },

  button: {
    backgroundColor: "#0D5EFF",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 18,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },
});