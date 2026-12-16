import { Animated, Easing } from 'react-native';

/**
 * One shared animation clock per (type, duration).
 * Every skeleton with the same settings reads the same Animated.Value,
 * so they all pulse / shimmer in sync, and the loop only runs while
 * at least one skeleton is mounted.
 */
export type ClockType = 'pulse' | 'shimmer';

export type Clock = {
  value: Animated.Value;
  refs: number;
  stop?: () => void;
};

const clocks = new Map<string, Clock>();

export function getClock(type: ClockType, duration: number): Clock {
  const key = `${type}:${duration}`;
  let clock = clocks.get(key);
  if (!clock) {
    clock = { value: new Animated.Value(0), refs: 0 };
    clocks.set(key, clock);
  }
  return clock;
}

export function retainClock(clock: Clock, type: ClockType, duration: number) {
  clock.refs += 1;
  if (clock.refs > 1) return;

  const timing = (toValue: number, time: number) =>
    Animated.timing(clock.value, {
      toValue,
      duration: time,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    });

  clock.value.setValue(0);
  const loop = Animated.loop(
    type === 'pulse'
      ? Animated.sequence([timing(1, duration / 2), timing(0, duration / 2)])
      : timing(1, duration)
  );
  loop.start();
  clock.stop = () => loop.stop();
}

export function releaseClock(clock: Clock) {
  clock.refs = Math.max(0, clock.refs - 1);
  if (clock.refs === 0) {
    clock.stop?.();
    clock.stop = undefined;
  }
}
