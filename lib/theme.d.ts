import { type ReactNode } from 'react';
export type SkeletonAnimation = 'pulse' | 'shimmer' | 'none';
export type SkeletonConfig = {
    animation?: SkeletonAnimation;
    /** background color of the placeholder */
    color?: string;
    /** color of the moving shimmer band */
    highlightColor?: string;
    /** one animation cycle, ms */
    duration?: number;
};
export declare function SkeletonProvider({ children, ...config }: SkeletonConfig & {
    children: ReactNode;
}): import("react").JSX.Element;
/** props > provider > defaults */
export declare function useSkeletonConfig(props: SkeletonConfig): Required<SkeletonConfig>;
