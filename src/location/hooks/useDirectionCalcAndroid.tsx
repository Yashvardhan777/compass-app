import { DeviceMotion } from "expo-sensors";
import { useEffect, useState } from "react";

export const useDirectionCalcAndroid = () => {
  const [deviceMotionHeading, setDeviceMotionHeading] = useState<number>(0);

  useEffect(() => {
    DeviceMotion.setUpdateInterval(1000);
    let deviceMotionSubscription = DeviceMotion.addListener(({ rotation }) => {
      // Extract rotation data
      const { alpha } = rotation || { alpha: 0 };

      // Calculate heading
      let calculatedHeading = 360 - (alpha * 180) / Math.PI;
      if (calculatedHeading < 0) {
        calculatedHeading += 360;
      }
      if (calculatedHeading > 360) {
        calculatedHeading -= 360;
      }

      setDeviceMotionHeading(calculatedHeading);
    });

    return () => {
      deviceMotionSubscription && deviceMotionSubscription.remove();
    };
  }, []);

  return deviceMotionHeading;
};
