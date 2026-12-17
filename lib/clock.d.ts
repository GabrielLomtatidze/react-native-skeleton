import { Animated } from 'react-native';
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
export declare function getClock(type: ClockType, duration: number): Clock;
export declare function retainClock(clock: Clock, type: ClockType, duration: number): void;
export declare function releaseClock(clock: Clock): void;
