import { useEffect, useState, type ReactNode } from 'react';
import {
  Animated,
  StyleSheet,
  View,
  type DimensionValue,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { getClock, releaseClock, retainClock } from './clock';
import { useSkeletonConfig, type SkeletonConfig } from './theme';
import { useReduceMotion } from './useReduceMotion';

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
  const settings = useSkeletonConfig(config);
  const reduceMotion = useReduceMotion();
  const { color, highlightColor, duration } = settings;
  const animation = reduceMotion ? 'none' : settings.animation;

  const clockType = animation === 'shimmer' ? 'shimmer' : 'pulse';
  const progress = getClock(clockType, duration);
  const [layoutWidth, setLayoutWidth] = useState(0);

  useEffect(() => {
    if (!loading || animation === 'none') return;
    const clock = getClock(clockType, duration);
    retainClock(clock, clockType, duration);
    return () => releaseClock(clock);
  }, [loading, animation, clockType, duration]);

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
          opacity: progress.value.interpolate({ inputRange: [0, 1], outputRange: [1, 0.4] }),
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
                  translateX: progress.value.interpolate({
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
