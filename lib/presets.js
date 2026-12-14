import { createElement as _createElement } from "react";
import { jsx as _jsx } from "react/jsx-runtime";
import { View } from 'react-native';
import { Skeleton } from './Skeleton';
export function SkeletonCircle({ size = 48, ...props }) {
    return _jsx(Skeleton, { ...props, width: size, height: size, radius: size / 2 });
}
export function SkeletonText({ lines = 3, gap = 8, height = 14, style, ...props }) {
    return (_jsx(View, { style: [{ gap, alignSelf: 'stretch' }, style], children: Array.from({ length: lines }, (_, i) => (_createElement(Skeleton, { ...props, key: i, height: height, width: i === lines - 1 && lines > 1 ? '60%' : '100%' }))) }));
}
