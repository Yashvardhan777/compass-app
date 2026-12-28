import { Image } from "expo-image";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

import { useDirectionCalc } from "./hooks/useDirectionCalc";

const Location = () => {
  const locationHeading = useDirectionCalc();
  const angle = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(angle, {
      toValue: locationHeading,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [locationHeading]);

  const rotateInterpolate = angle.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/compass.png")}
        contentFit="cover"
        transition={1000}
        style={styles.image}
      />
      <Animated.View
        style={{
          ...styles.pointer,
          transform: [{ rotate: rotateInterpolate }],
        }}
      >
        <View style={styles.redPointer} />
      </Animated.View>

      {locationHeading === -1 && (
        <Text style={styles.text}>Please enable location</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  image: {
    width: 350,
    height: 350,
    alignSelf: "center",
  },
  pointer: {
    width: 300,
    height: 2,
    top: 173,
    left: 30,
    backgroundColor: "black",
    position: "absolute",
  },
  redPointer: {
    width: 150,
    height: 2,
    backgroundColor: "red",
  },
  text: {
    alignSelf: "center",
    marginVertical: 24,
    color: "red",
  },
});

export default React.memo(Location);
