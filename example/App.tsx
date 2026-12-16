import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Skeleton,
  SkeletonCircle,
  SkeletonProvider,
  SkeletonText,
} from '@gabriellomtatidze/react-native-skeleton';

// The demo switches automatically: skeleton -> real content -> skeleton ...
const LOADING_MS = 2500;
const LOADED_MS = 1500;

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function ProfileRow({ loading }: { loading: boolean }) {
  return (
    <View style={styles.row}>
      <SkeletonCircle size={48} loading={loading}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>G</Text>
        </View>
      </SkeletonCircle>
      <View style={styles.flex}>
        {loading ? (
          <SkeletonText lines={2} height={12} gap={6} />
        ) : (
          <>
            <Text style={styles.name}>Gabriel Lomtatidze</Text>
            <Text style={styles.sub}>React Native developer</Text>
          </>
        )}
      </View>
    </View>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setLoading((v) => !v), loading ? LOADING_MS : LOADED_MS);
    return () => clearTimeout(id);
  }, [loading]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>react-native-skeleton</Text>
      <Text style={styles.status}>{loading ? 'Loading...' : 'Loaded!'}</Text>

      <Card title="PULSE">
        <ProfileRow loading={loading} />
      </Card>

      <SkeletonProvider animation="shimmer">
        <Card title="SHIMMER">
          <ProfileRow loading={loading} />
          <Skeleton height={90} radius={12} loading={loading}>
            <View style={styles.image}>
              <Text style={styles.imageText}>Your content</Text>
            </View>
          </Skeleton>
        </Card>

        <Card title="CUSTOM COLORS">
          <Skeleton
            height={22}
            color="#FFE0B2"
            highlightColor="#FF9800"
            duration={900}
            loading={loading}
          >
            <Text style={styles.name}>Fast orange shimmer</Text>
          </Skeleton>
        </Card>

        <Card title="TEXT LINES">
          {loading ? (
            <SkeletonText lines={3} height={12} gap={6} />
          ) : (
            <Text style={styles.sub}>
              Skeletons are replaced by your real content as soon as loading is false.
            </Text>
          )}
        </Card>
      </SkeletonProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, padding: 16, paddingTop: 56, gap: 10, backgroundColor: '#F5F6F8' },
  title: { fontSize: 20, fontWeight: '800', textAlign: 'center' },
  status: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 2 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 12, gap: 10 },
  cardTitle: { fontSize: 11, fontWeight: '700', color: '#999', letterSpacing: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  name: { fontSize: 15, fontWeight: '700' },
  sub: { fontSize: 13, color: '#555' },
  image: {
    height: 90,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: { color: '#2E7D32', fontWeight: '600' },
});
