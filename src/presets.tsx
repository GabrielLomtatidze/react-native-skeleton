import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Skeleton, type SkeletonProps } from './Skeleton';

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
