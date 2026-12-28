import { Image } from "expo-image";
import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";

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
    <View style={{ position: "relative" }}>
      <Image
        source={require("@/assets/compass.png")}
        contentFit="cover"
        transition={1000}
        style={{ width: 350, height: 350, alignSelf: "center" }}
      />
      <Animated.View
        style={{
          width: 300,
          height: 2,
          top: 173,
          left: 30,
          backgroundColor: "black",
          position: "absolute",
          transform: [{ rotate: rotateInterpolate }],
        }}
      >
        <View
          style={{
            width: 150,
            height: 2,
            backgroundColor: "red",
          }}
        />
      </Animated.View>
    </View>
  );
};

export default React.memo(Location);
