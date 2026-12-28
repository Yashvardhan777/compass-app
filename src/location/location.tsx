import React from "react";
import { Text, View } from "react-native";

import { useDirectionCalc } from "./hooks/useDirectionCalc";

const Location = () => {
  const locationHeading = useDirectionCalc();

  return (
    <View>
      <Text>{locationHeading}</Text>
    </View>
  );
};

export default React.memo(Location);
