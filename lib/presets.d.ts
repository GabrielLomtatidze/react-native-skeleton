import { type StyleProp, type ViewStyle } from 'react-native';
import { type SkeletonProps } from './Skeleton';
type CircleProps = Omit<SkeletonProps, 'width' | 'height' | 'radius'> & {
    size?: number;
};
export declare function SkeletonCircle({ size, ...props }: CircleProps): import("react").JSX.Element;
type TextProps = Omit<SkeletonProps, 'style' | 'children' | 'loading' | 'width'> & {
    lines?: number;
    gap?: number;
    style?: StyleProp<ViewStyle>;
};
export declare function SkeletonText({ lines, gap, height, style, ...props }: TextProps): import("react").JSX.Element;
export {};
