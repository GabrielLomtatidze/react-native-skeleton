# @gabriellomtatidze/react-native-skeleton

Skeleton loaders (pulse & shimmer) for React Native and Expo. No native code, no extra dependencies.

## Install

    npm install @gabriellomtatidze/react-native-skeleton

## Usage

```tsx
import { Skeleton, SkeletonCircle, SkeletonText } from '@gabriellomtatidze/react-native-skeleton';

<Skeleton width={200} height={20} />
<SkeletonCircle size={48} />
<SkeletonText lines={3} />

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
