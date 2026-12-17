import { type StyleProp, type ViewStyle } from 'react-native';
import { type SkeletonProps } from './Skeleton';
import type { SkeletonConfig } from './theme';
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
export declare function SkeletonCard({ image, imageHeight, avatar, lines, radius, style, ...config }: CardProps): import("react").JSX.Element;
type ListProps = SkeletonConfig & {
    /** how many placeholder items (default 3) */
    count?: number;
    gap?: number;
    /** custom placeholder for one item; default is avatar + two text lines */
    renderItem?: (index: number) => React.ReactNode;
    style?: StyleProp<ViewStyle>;
};
/** Ready-made list placeholder: repeats an item `count` times */
export declare function SkeletonList({ count, gap, renderItem, style, ...config }: ListProps): import("react").JSX.Element;
export {};
