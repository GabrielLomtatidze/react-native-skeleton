import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
const SkeletonContext = createContext({});
export function SkeletonProvider({ children, ...config }) {
    return _jsx(SkeletonContext.Provider, { value: config, children: children });
}
/** props > provider > defaults */
export function useSkeletonConfig(props) {
    const context = useContext(SkeletonContext);
    const dark = useColorScheme() === 'dark';
    return {
        animation: props.animation ?? context.animation ?? 'pulse',
        color: props.color ?? context.color ?? (dark ? '#2A2D32' : '#E1E4E8'),
        highlightColor: props.highlightColor ?? context.highlightColor ?? (dark ? '#4A4F57' : '#FFFFFF'),
        duration: props.duration ?? context.duration ?? 1200,
    };
}
