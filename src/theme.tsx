import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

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

const SkeletonContext = createContext<SkeletonConfig>({});

export function SkeletonProvider({ children, ...config }: SkeletonConfig & { children: ReactNode }) {
  return <SkeletonContext.Provider value={config}>{children}</SkeletonContext.Provider>;
}

/** props > provider > defaults */
export function useSkeletonConfig(props: SkeletonConfig): Required<SkeletonConfig> {
  const context = useContext(SkeletonContext);
  const dark = useColorScheme() === 'dark';

  return {
    animation: props.animation ?? context.animation ?? 'pulse',
    color: props.color ?? context.color ?? (dark ? '#2A2D32' : '#E1E4E8'),
    highlightColor:
      props.highlightColor ?? context.highlightColor ?? (dark ? '#4A4F57' : '#FFFFFF'),
    duration: props.duration ?? context.duration ?? 1200,
  };
}
