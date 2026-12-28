import * as Location from "expo-location";
import { useEffect, useState } from "react";

export const useDirectionCalcIos = () => {
  const [locationHeading, setLocationHeading] = useState<number>(0);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        return;
      }
      let locationSubscription = await Location.watchHeadingAsync((head) =>
        setLocationHeading(head.trueHeading),
      );

      return () => {
        locationSubscription && locationSubscription.remove();
      };
    })();
  }, []);

  return locationHeading;
};
