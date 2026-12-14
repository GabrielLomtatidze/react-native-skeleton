import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  View,
  type DimensionValue,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSkeletonConfig, type SkeletonConfig } from './theme';

export type SkeletonProps = SkeletonConfig & {
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  /** when false, children are rendered instead of the placeholder */
  loading?: boolean;
  children?: ReactNode;
};

// opacity of each slice: soft edges, bright middle (no gradient library needed)
const BAND = [0.05, 0.12, 0.25, 0.4, 0.55, 0.4, 0.25, 0.12, 0.05];

export function Skeleton({
  width = '100%',
  height = 16,
  radius = 8,
  style,
  loading = true,
  children,
  ...config
}: SkeletonProps) {
  const { animation, color, highlightColor, duration } = useSkeletonConfig(config);
  const progress = useRef(new Animated.Value(0)).current;
  const [layoutWidth, setLayoutWidth] = useState(0);

  useEffect(() => {
    progress.setValue(0);
    if (!loading || animation === 'none') return;

    const timing = (toValue: number, time: number) =>
      Animated.timing(progress, {
        toValue,
        duration: time,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      });

    const loop = Animated.loop(
      animation === 'pulse'
        ? Animated.sequence([timing(1, duration / 2), timing(0, duration / 2)])
        : timing(1, duration)
    );
    loop.start();
    return () => loop.stop();
  }, [loading, animation, duration, progress]);

  if (!loading) return <>{children}</>;

  const onLayout = (e: LayoutChangeEvent) => setLayoutWidth(e.nativeEvent.layout.width);
  const bandWidth = layoutWidth * 0.6;

  return (
    <Animated.View
      onLayout={onLayout}
      accessible
      accessibilityLabel="Loading"
      accessibilityState={{ busy: true }}
      style={[
        { width, height, borderRadius: radius, backgroundColor: color, overflow: 'hidden' },
        animation === 'pulse' && {
          opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.4] }),
        },
        style,
      ]}
    >
      {animation === 'shimmer' && layoutWidth > 0 && (
        <Animated.View
          style={[
            styles.band,
            {
              width: bandWidth,
              transform: [
                {
                  translateX: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-bandWidth, layoutWidth],
                  }),
                },
              ],
            },
          ]}
        >
          {BAND.map((opacity, i) => (
            <View key={i} style={{ flex: 1, opacity, backgroundColor: highlightColor }} />
          ))}
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  band: { position: 'absolute', top: 0, bottom: 0, left: 0, flexDirection: 'row' },
});
