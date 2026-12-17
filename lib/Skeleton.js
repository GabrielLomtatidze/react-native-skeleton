import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View, } from 'react-native';
import { getClock, releaseClock, retainClock } from './clock';
import { useSkeletonConfig } from './theme';
import { useReduceMotion } from './useReduceMotion';
// opacity of each slice: soft edges, bright middle (no gradient library needed)
const BAND = [0.05, 0.12, 0.25, 0.4, 0.55, 0.4, 0.25, 0.12, 0.05];
export function Skeleton({ width = '100%', height = 16, radius = 8, style, loading = true, children, ...config }) {
    const settings = useSkeletonConfig(config);
    const reduceMotion = useReduceMotion();
    const { color, highlightColor, duration } = settings;
    const animation = reduceMotion ? 'none' : settings.animation;
    const clockType = animation === 'shimmer' ? 'shimmer' : 'pulse';
    const progress = getClock(clockType, duration);
    const [layoutWidth, setLayoutWidth] = useState(0);
    useEffect(() => {
        if (!loading || animation === 'none')
            return;
        const clock = getClock(clockType, duration);
        retainClock(clock, clockType, duration);
        return () => releaseClock(clock);
    }, [loading, animation, clockType, duration]);
    if (!loading)
        return _jsx(_Fragment, { children: children });
    const onLayout = (e) => setLayoutWidth(e.nativeEvent.layout.width);
    const bandWidth = layoutWidth * 0.6;
    return (_jsx(Animated.View, { onLayout: onLayout, accessible: true, accessibilityLabel: "Loading", accessibilityState: { busy: true }, style: [
            { width, height, borderRadius: radius, backgroundColor: color, overflow: 'hidden' },
            animation === 'pulse' && {
                opacity: progress.value.interpolate({ inputRange: [0, 1], outputRange: [1, 0.4] }),
            },
            style,
        ], children: animation === 'shimmer' && layoutWidth > 0 && (_jsx(Animated.View, { style: [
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
            ], children: BAND.map((opacity, i) => (_jsx(View, { style: { flex: 1, opacity, backgroundColor: highlightColor } }, i))) })) }));
}
const styles = StyleSheet.create({
    band: { position: 'absolute', top: 0, bottom: 0, left: 0, flexDirection: 'row' },
});
