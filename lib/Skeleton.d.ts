import { type ReactNode } from 'react';
import { type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import { type SkeletonConfig } from './theme';
export type SkeletonProps = SkeletonConfig & {
    width?: DimensionValue;
    height?: DimensionValue;
    radius?: number;
    style?: StyleProp<ViewStyle>;
    /** when false, children are rendered instead of the placeholder */
    loading?: boolean;
    children?: ReactNode;
};
export declare function Skeleton({ width, height, radius, style, loading, children, ...config }: SkeletonProps): import("react").JSX.Element;
