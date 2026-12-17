# @gabriellomtatidze/react-native-skeleton

Skeleton loaders (pulse & shimmer) for React Native and Expo. No native code, no extra dependencies.

## Install

    npm install @gabriellomtatidze/react-native-skeleton

## Usage

```tsx
<<<<<<< HEAD
import { Skeleton, SkeletonCircle, SkeletonText, SkeletonCard, SkeletonList } from '@gabriellomtatidze/react-native-skeleton';
=======
import { Skeleton, SkeletonCircle, SkeletonText } from '@gabriellomtatidze/react-native-skeleton';
>>>>>>> 8402ae97b81f799463a5aeb234fecc5a156663f2

<Skeleton width={200} height={20} />
<SkeletonCircle size={48} />
<SkeletonText lines={3} />
<SkeletonCard avatar />            {/* image + avatar + text */}
<SkeletonList count={5} />      {/* avatar + text rows */}

<Skeleton height={180} loading={isLoading} animation="shimmer">
  <Content />
</Skeleton>
```

## Props

| Prop | Default |
|---|---|
| width / height | '100%' / 16 |
| radius | 8 |
| animation | 'pulse' ('pulse', 'shimmer', 'none') |
| color / highlightColor | follows light/dark mode |
| duration | 1200 |
| loading | true |

Wrap your app in `<SkeletonProvider>` to set `animation`, `color`, `highlightColor` and `duration` globally.

## Ready-made components

| Component | Props |
|---|---|
| `SkeletonCard` | `image` (true), `imageHeight` (140), `avatar` (false), `lines` (2) |
| `SkeletonList` | `count` (3), `gap` (16), `renderItem(index)` |

```tsx
{isLoading ? <SkeletonList count={5} /> : <FlatList ... />}
```

## Notes
- All skeletons with the same `animation` and `duration` animate in sync.
- If the user enabled "Reduce Motion" in system settings, skeletons stay static.
