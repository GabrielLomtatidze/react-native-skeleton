import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View, } from 'react-native';
import { useSkeletonConfig } from './theme';
// opacity of each slice: soft edges, bright middle (no gradient library needed)
const BAND = [0.05, 0.12, 0.25, 0.4, 0.55, 0.4, 0.25, 0.12, 0.05];
export function Skeleton({ width = '100%', height = 16, radius = 8, style, loading = true, children, ...config }) {
    const { animation, color, highlightColor, duration } = useSkeletonConfig(config);
    const progress = useRef(new Animated.Value(0)).current;
    const [layoutWidth, setLayoutWidth] = useState(0);
    useEffect(() => {
        progress.setValue(0);
        if (!loading || animation === 'none')
            return;
        const timing = (toValue, time) => Animated.timing(progress, {
            toValue,
            duration: time,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
        });
        const loop = Animated.loop(animation === 'pulse'
            ? Animated.sequence([timing(1, duration / 2), timing(0, duration / 2)])
            : timing(1, duration));
        loop.start();
        return () => loop.stop();
    }, [loading, animation, duration, progress]);
    if (!loading)
        return _jsx(_Fragment, { children: children });
    const onLayout = (e) => setLayoutWidth(e.nativeEvent.layout.width);
    const bandWidth = layoutWidth * 0.6;
    return (_jsx(Animated.View, { onLayout: onLayout, accessible: true, accessibilityLabel: "Loading", accessibilityState: { busy: true }, style: [
            { width, height, borderRadius: radius, backgroundColor: color, overflow: 'hidden' },
            animation === 'pulse' && {
                opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.4] }),
            },
            style,
        ], children: animation === 'shimmer' && layoutWidth > 0 && (_jsx(Animated.View, { style: [
                styles.band,
                {
                    width: bandWidth,
                    transform: [
                        {
                            translateX: progress.interpolate({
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
