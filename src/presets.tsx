import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Skeleton, type SkeletonProps } from './Skeleton';
import type { SkeletonConfig } from './theme';

type CircleProps = Omit<SkeletonProps, 'width' | 'height' | 'radius'> & { size?: number };

export function SkeletonCircle({ size = 48, ...props }: CircleProps) {
  return <Skeleton {...props} width={size} height={size} radius={size / 2} />;
}

type TextProps = Omit<SkeletonProps, 'style' | 'children' | 'loading' | 'width'> & {
  lines?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
};

export function SkeletonText({ lines = 3, gap = 8, height = 14, style, ...props }: TextProps) {
  return (
    <View style={[{ gap, alignSelf: 'stretch' }, style]}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          {...props}
          key={i}
          height={height}
          width={i === lines - 1 && lines > 1 ? '60%' : '100%'}
        />
      ))}
    </View>
  );
}

type CardProps = SkeletonConfig & {
  /** show the big image/cover block on top (default true) */
  image?: boolean;
  imageHeight?: number;
  /** show a round avatar next to the text (default false) */
  avatar?: boolean;
  /** number of text lines (default 2) */
  lines?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

/** Ready-made card placeholder: image + optional avatar + text lines */
export function SkeletonCard({
  image = true,
  imageHeight = 140,
  avatar = false,
  lines = 2,
  radius = 12,
  style,
  ...config
}: CardProps) {
  return (
    <View style={[{ gap: 12, alignSelf: 'stretch' }, style]}>
      {image && <Skeleton {...config} height={imageHeight} radius={radius} />}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {avatar && <SkeletonCircle {...config} size={40} />}
        <SkeletonText {...config} lines={lines} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

type ListProps = SkeletonConfig & {
  /** how many placeholder items (default 3) */
  count?: number;
  gap?: number;
  /** custom placeholder for one item; default is avatar + two text lines */
  renderItem?: (index: number) => React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Ready-made list placeholder: repeats an item `count` times */
export function SkeletonList({ count = 3, gap = 16, renderItem, style, ...config }: ListProps) {
  return (
    <View style={[{ gap, alignSelf: 'stretch' }, style]}>
      {Array.from({ length: count }, (_, i) =>
        renderItem ? (
          <View key={i}>{renderItem(i)}</View>
        ) : (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <SkeletonCircle {...config} size={48} />
            <SkeletonText {...config} lines={2} height={12} gap={6} style={{ flex: 1 }} />
          </View>
        )
      )}
    </View>
  );
}
