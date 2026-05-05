import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Pressable,
  useColorScheme,
  Platform,
} from "react-native";

export default function App() {
  const scheme = useColorScheme();
  const dark = scheme === "dark";

  const [following, setFollowing] = useState(false);

  const colors = {
    bg: dark ? "#121212" : "#F5F5F5",
    card: dark ? "#1E1E1E" : "#FFFFFF",
    text: dark ? "#FFFFFF" : "#111111",
    sub: dark ? "#BBBBBB" : "#666666",
    primary: "#4A90E2",
  };

  const posts = Array.from({ length: 18 }).map((_, i) => ({
    id: i.toString(),
    image: `https://picsum.photos/300?random=${i}`,
  }));

  const shadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.15,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 4 },
    },
    android: { elevation: 4 },
  });

  const renderPost = ({ item }) => (
    <Image source={{ uri: item.image }} style={styles.post} />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* HEADER */}
      <View style={[styles.card, shadow, { backgroundColor: colors.card }]}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300" }}
          style={styles.avatar}
        />

        <Text style={[styles.name, { color: colors.text }]}>Lucas Leite</Text>
        <Text style={[styles.role, { color: colors.sub }]}>Desenvolvedor</Text>

        {/* ESTATÍSTICAS */}
        <View style={styles.stats}>
          <Stat label="Posts" value="120" colors={colors} />
          <Stat label="Seguidores" value="2.3k" colors={colors} />
          <Stat label="Seguindo" value="180" colors={colors} />
        </View>

        {/* BOTÃO SEGUIR */}
        <Pressable
          onPress={() => setFollowing(!following)}
          style={[
            styles.followBtn,
            {
              backgroundColor: following ? "transparent" : colors.primary,
              borderWidth: 2,
              borderColor: colors.primary,
            },
          ]}
        >
          <Text
            style={{
              color: following ? colors.primary : "#FFF",
              fontWeight: "bold",
            }}
          >
            {following ? "Seguindo" : "Seguir"}
          </Text>
        </Pressable>
      </View>

      {/* GRID POSTS */}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={{ padding: 6 }}
      />
    </SafeAreaView>
  );
}

function Stat({ label, value, colors }) {
  return (
    <View style={{ alignItems: "center" }}>
      <Text style={{ color: colors.text, fontSize: 18, fontWeight: "bold" }}>
        {value}
      </Text>
      <Text style={{ color: colors.sub }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  card: {
    margin: 12,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
  },

  role: {
    marginBottom: 16,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 18,
  },

  followBtn: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 25,
  },

  post: {
    width: "31%",
    aspectRatio: 1,
    margin: "1%",
    borderRadius: 10,
  },
});
