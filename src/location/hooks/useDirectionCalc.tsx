import { Platform } from "react-native";
import { useDirectionCalcAndroid } from "./useDirectionCalcAndroid";
import { useDirectionCalcIos } from "./useDirectionCalcIos";

export const useDirectionCalc = () => {
  const isIosDevice = Platform.OS === "ios";

  if (isIosDevice) return useDirectionCalcIos();
  return useDirectionCalcAndroid();
};
