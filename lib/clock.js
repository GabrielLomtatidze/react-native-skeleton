import { Animated, Easing } from 'react-native';
const clocks = new Map();
export function getClock(type, duration) {
    const key = `${type}:${duration}`;
    let clock = clocks.get(key);
    if (!clock) {
        clock = { value: new Animated.Value(0), refs: 0 };
        clocks.set(key, clock);
    }
    return clock;
}
export function retainClock(clock, type, duration) {
    clock.refs += 1;
    if (clock.refs > 1)
        return;
    const timing = (toValue, time) => Animated.timing(clock.value, {
        toValue,
        duration: time,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
    });
    clock.value.setValue(0);
    const loop = Animated.loop(type === 'pulse'
        ? Animated.sequence([timing(1, duration / 2), timing(0, duration / 2)])
        : timing(1, duration));
    loop.start();
    clock.stop = () => loop.stop();
}
export function releaseClock(clock) {
    clock.refs = Math.max(0, clock.refs - 1);
    if (clock.refs === 0) {
        clock.stop?.();
        clock.stop = undefined;
    }
}
