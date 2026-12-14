import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import {
  Skeleton,
  SkeletonCircle,
  SkeletonProvider,
  SkeletonText,
} from '@gabriellomtatidze/react-native-skeleton';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(id);
  }, []);

  return (
    <SkeletonProvider animation="shimmer">
      <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <SkeletonCircle size={56} loading={loading} />
          <View style={{ flex: 1 }}>{loading && <SkeletonText lines={2} />}</View>
        </View>

        <Skeleton height={180} radius={16} loading={loading}>
          <Text>Data loaded!</Text>
        </Skeleton>
      </View>
    </SkeletonProvider>
  );
}
