import { useState } from "react";
import { StyleSheet } from "react-native";
import {
  GestureDetector,
  usePinchGesture,
  usePanGesture,
  useTapGesture,
  useSimultaneousGestures,
} from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

export function PinchZoom({ children }) {
  const [isZoomed, setIsZoomed] = useState(false);

  const width = useSharedValue(0);
  const height = useSharedValue(0);

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  useAnimatedReaction(
    () => scale.value > 1.02,
    (zoomed, prevZoomed) => {
      if (zoomed !== prevZoomed) {
        scheduleOnRN(setIsZoomed, zoomed);
      }
    },
  );

  const clampOffset = (x, y, currentScale) => {
    "worklet";
    const maxX = Math.max(0, (width.value * (currentScale - 1)) / 2);
    const maxY = Math.max(0, (height.value * (currentScale - 1)) / 2);
    return {
      x: Math.min(Math.max(x, -maxX), maxX),
      y: Math.min(Math.max(y, -maxY), maxY),
    };
  };

  const resetPosition = () => {
    "worklet";
    scale.value = withTiming(1);
    savedScale.value = 1;
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
  };

  const pinchGesture = usePinchGesture({
    onUpdate: (e) => {
      const nextScale = Math.min(Math.max(savedScale.value * e.scale, 1), 4);
      scale.value = nextScale;

      const clamped = clampOffset(
        savedTranslateX.value,
        savedTranslateY.value,
        nextScale,
      );
      translateX.value = clamped.x;
      translateY.value = clamped.y;
    },
    onDeactivate: () => {
      if (scale.value <= 1.05) {
        resetPosition();
      } else {
        savedScale.value = scale.value;
        savedTranslateX.value = translateX.value;
        savedTranslateY.value = translateY.value;
      }
    },
  });

  // Require 2 fingers at 1x (so 1-finger ScrollView works), 1 finger when zoomed in
  const panGesture = usePanGesture({
    minPointers: isZoomed ? 1 : 2,
    minDistance: 10,
    onUpdate: (e) => {
      if (scale.value <= 1) return;

      const clamped = clampOffset(
        savedTranslateX.value + e.translationX,
        savedTranslateY.value + e.translationY,
        scale.value,
      );
      translateX.value = clamped.x;
      translateY.value = clamped.y;
    },
    onDeactivate: () => {
      if (scale.value <= 1) return;
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    },
  });

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onDeactivate: (e, success) => {
      if (!success) return;
      if (scale.value > 1) {
        resetPosition();
      } else {
        scale.value = withTiming(2);
        savedScale.value = 2;
      }
    },
  });

  const composed = useSimultaneousGestures(doubleTap, pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const onLayout = (e) => {
    width.value = e.nativeEvent.layout.width;
    height.value = e.nativeEvent.layout.height;
  };

  return (
    <GestureDetector gesture={composed}>
      <Animated.View onLayout={onLayout} style={[styles.flex, animatedStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

export default PinchZoom;

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
