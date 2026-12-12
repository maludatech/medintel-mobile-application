import { useEffect } from "react";
import { DimensionValue, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { Card } from "./screen";

/** Pulsing placeholder block. */
export function Skeleton({
  width = "100%",
  height = 16,
  radius = 8,
}: {
  width?: DimensionValue;
  height?: number;
  radius?: number;
}) {
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[{ width, height, borderRadius: radius }, style]}
      className="bg-gray-200 dark:bg-green-950"
    />
  );
}

export function DashboardSkeleton() {
  return (
    <>
      <View className="flex-row gap-3">
        {[0, 1].map((i) => (
          <View key={i} className="flex-1">
            <Card>
              <Skeleton width="60%" height={12} />
              <Skeleton width="40%" height={28} />
            </Card>
          </View>
        ))}
      </View>
      <Card>
        <Skeleton width="45%" height={16} />
        <Skeleton width="70%" height={22} />
        <Skeleton width="35%" height={12} />
        <Skeleton width={64} height={24} radius={12} />
      </Card>
      <Card>
        <Skeleton width="50%" height={16} />
        {[0, 1, 2].map((i) => (
          <View key={i} className="flex-row items-center justify-between py-1">
            <View className="gap-2">
              <Skeleton width={140} height={14} />
              <Skeleton width={80} height={10} />
            </View>
            <Skeleton width={56} height={24} radius={12} />
          </View>
        ))}
      </Card>
    </>
  );
}

export function HistorySkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i}>
          <View className="flex-row items-center justify-between">
            <Skeleton width="55%" height={20} />
            <Skeleton width={56} height={24} radius={12} />
          </View>
          <Skeleton width="40%" height={10} />
          <Skeleton width="80%" height={14} />
          <Skeleton width="65%" height={10} />
          <Skeleton width={120} height={14} />
        </Card>
      ))}
    </>
  );
}

/** Shown while the AI analyzes symptoms. */
export function AnalyzingSkeleton() {
  return (
    <>
      <Skeleton width="50%" height={28} />
      <Card>
        <Skeleton width="65%" height={24} />
        <Skeleton width="35%" height={16} />
        <Skeleton width={64} height={24} radius={12} />
        <Skeleton height={14} />
        <Skeleton width="85%" height={14} />
      </Card>
    </>
  );
}
