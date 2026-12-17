import { createElement as _createElement } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View } from 'react-native';
import { Skeleton } from './Skeleton';
export function SkeletonCircle({ size = 48, ...props }) {
    return _jsx(Skeleton, { ...props, width: size, height: size, radius: size / 2 });
}
export function SkeletonText({ lines = 3, gap = 8, height = 14, style, ...props }) {
    return (_jsx(View, { style: [{ gap, alignSelf: 'stretch' }, style], children: Array.from({ length: lines }, (_, i) => (_createElement(Skeleton, { ...props, key: i, height: height, width: i === lines - 1 && lines > 1 ? '60%' : '100%' }))) }));
}
/** Ready-made card placeholder: image + optional avatar + text lines */
export function SkeletonCard({ image = true, imageHeight = 140, avatar = false, lines = 2, radius = 12, style, ...config }) {
    return (_jsxs(View, { style: [{ gap: 12, alignSelf: 'stretch' }, style], children: [image && _jsx(Skeleton, { ...config, height: imageHeight, radius: radius }), _jsxs(View, { style: { flexDirection: 'row', alignItems: 'center', gap: 12 }, children: [avatar && _jsx(SkeletonCircle, { ...config, size: 40 }), _jsx(SkeletonText, { ...config, lines: lines, style: { flex: 1 } })] })] }));
}
/** Ready-made list placeholder: repeats an item `count` times */
export function SkeletonList({ count = 3, gap = 16, renderItem, style, ...config }) {
    return (_jsx(View, { style: [{ gap, alignSelf: 'stretch' }, style], children: Array.from({ length: count }, (_, i) => renderItem ? (_jsx(View, { children: renderItem(i) }, i)) : (_jsxs(View, { style: { flexDirection: 'row', alignItems: 'center', gap: 12 }, children: [_jsx(SkeletonCircle, { ...config, size: 48 }), _jsx(SkeletonText, { ...config, lines: 2, height: 12, gap: 6, style: { flex: 1 } })] }, i))) }));
}
