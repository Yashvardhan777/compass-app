import { StyleSheet, View } from "react-native";

import Location from "@/location";

export default function Index() {
  return (
    <View style={styles.container}>
      <Location />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
});
