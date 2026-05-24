import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
  useWindowDimensions,
} from "react-native";

import { router } from "expo-router";

export default function Dashboard() {
  const { width, height } = useWindowDimensions();

  return (
    <ImageBackground
      source={require("../assets/images/deshboard.bg.png")}
      style={[
        styles.container,
        {
          width: width,
          minHeight: height,
        },
      ]}
      imageStyle={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <ScrollView
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Image
              source={require("../assets/images/logo.fordd.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />

            <Text style={styles.subtitle}>
              Painel inteligente de retenção pós-venda
            </Text>
          </View>

          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Atualizar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardsContainer}>
          <View style={[styles.card, styles.redCard]}>
            <Text style={styles.cardLabel}>🔴 Alto risco</Text>

            <Text style={styles.cardNumber}>28</Text>

            <Text style={styles.cardDescription}>
              Clientes precisam de atenção imediata
            </Text>
          </View>

          <View style={[styles.card, styles.yellowCard]}>
            <Text style={styles.cardLabel}>🟡 Médio risco</Text>

            <Text style={styles.cardNumber}>54</Text>

            <Text style={styles.cardDescription}>
              Clientes próximos da revisão
            </Text>
          </View>

          <View style={[styles.card, styles.greenCard]}>
            <Text style={styles.cardLabel}>🟢 Baixo risco</Text>

            <Text style={styles.cardNumber}>112</Text>

            <Text style={styles.cardDescription}>
              Clientes em situação saudável
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Clientes com maior risco de abandono
          </Text>

          <View style={styles.clientCard}>
            <View>
              <Text style={styles.clientName}>Marcos Silva</Text>

              <Text style={styles.clientInfo}>
                Ranger XLT 2022 • 98.000km
              </Text>
            </View>

            <View style={styles.dangerBadge}>
              <Text style={styles.badgeText}>ALTO</Text>
            </View>
          </View>

          <View style={styles.clientCard}>
            <View>
              <Text style={styles.clientName}>Fernanda Costa</Text>

              <Text style={styles.clientInfo}>
                Territory Titanium • 61.000km
              </Text>
            </View>

            <View style={styles.warningBadge}>
              <Text style={styles.badgeText}>MÉDIO</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/clientes")}
        >
          <Text style={styles.buttonText}>Ver Todos os Clientes</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B18",
  },

  backgroundImage: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 20, 0.78)",
  },

  scrollContent: {
    flexGrow: 1,
    padding: 28,
    paddingBottom: 60,
    width: "100%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 34,
    zIndex: 2,
  },

  logoContainer: {
    justifyContent: "center",
  },

  headerLogo: {
    width: 180,
    height: 70,
    marginBottom: 8,
  },

  subtitle: {
    color: "#9FB2CC",
    fontSize: 16,
  },

  headerButton: {
    backgroundColor: "rgba(0, 87, 255, 0.18)",
    borderWidth: 1,
    borderColor: "#0057FF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 14,
  },

  headerButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },

  cardsContainer: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 30,
    zIndex: 2,
    width: "100%",
  },

  card: {
    flex: 1,
    borderRadius: 24,
    padding: 24,
    backgroundColor: "rgba(10, 20, 38, 0.82)",

    shadowColor: "#0057FF",
    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 8,
  },

  redCard: {
    borderWidth: 1,
    borderColor: "#FF3B30",
  },

  yellowCard: {
    borderWidth: 1,
    borderColor: "#FFB800",
  },

  greenCard: {
    borderWidth: 1,
    borderColor: "#1ED760",
  },

  cardLabel: {
    color: "#FFFFFF",
    fontSize: 18,
    marginBottom: 14,
  },

  cardNumber: {
    color: "#FFFFFF",
    fontSize: 56,
    fontWeight: "900",
    marginBottom: 10,
  },

  cardDescription: {
    color: "#B8C5D6",
    fontSize: 15,
    lineHeight: 22,
  },

  section: {
    backgroundColor: "rgba(12, 22, 40, 0.82)",
    borderRadius: 26,
    padding: 24,
    marginBottom: 28,
    zIndex: 2,

    borderWidth: 1,
    borderColor: "rgba(0, 87, 255, 0.18)",
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 24,
  },

  clientCard: {
    backgroundColor: "rgba(17, 31, 51, 0.92)",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },

  clientName: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },

  clientInfo: {
    color: "#9FB2CC",
    fontSize: 15,
  },

  dangerBadge: {
    backgroundColor: "#FF3B30",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },

  warningBadge: {
    backgroundColor: "#FFB800",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },

  button: {
    backgroundColor: "#0057FF",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 40,
    zIndex: 2,

    shadowColor: "#0057FF",
    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 18,
  },
});