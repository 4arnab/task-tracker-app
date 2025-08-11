import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  login: {
    width: 100,
    height: 30,
    // paddingInline: 10,
    backgroundColor: "orange",
    color: "#fff",
    borderRadius: 5,
    textAlign: "center",
    marginTop: 10,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
