import { Link } from "expo-router";
import { View, StyleSheet, Text } from "react-native";

export default function Home() {
  return (
    <View
      style={styles.view}
    >
      <Text>Edit app/.tsx to edit this screen.</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
