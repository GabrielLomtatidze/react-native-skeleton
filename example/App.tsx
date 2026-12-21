import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Skeleton,
  SkeletonCard,
  SkeletonCircle,
  SkeletonList,
  SkeletonProvider,
  SkeletonText,
} from '@gabriellomtatidze/react-native-skeleton';

// The demo switches automatically: skeleton -> real content -> skeleton ...
const LOADING_MS = 3000;
const LOADED_MS = 1500;

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ loading, name, sub }: { loading: boolean; name: string; sub: string }) {
  return (
    <View style={styles.row}>
      <SkeletonCircle size={44} loading={loading}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name[0]}</Text>
        </View>
      </SkeletonCircle>
      <View style={styles.flex}>
        {loading ? (
          <SkeletonText lines={2} height={11} gap={6} />
        ) : (
          <>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.sub}>{sub}</Text>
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
        <Row loading={loading} name="Gabriel" sub="React Native developer" />
      </Card>

      <SkeletonProvider animation="shimmer">
        <Card title="SHIMMER · SkeletonCard">
          {loading ? (
            <SkeletonCard avatar imageHeight={70} lines={2} />
          ) : (
            <View style={styles.loadedCard}>
              <Text style={styles.name}>Your real card content</Text>
            </View>
          )}
        </Card>

        <Card title="SHIMMER · SkeletonList">
          {loading ? (
            <SkeletonList count={2} gap={12} />
          ) : (
            <>
              <Row loading={false} name="Anna" sub="Designer" />
              <Row loading={false} name="Luka" sub="Backend developer" />
            </>
          )}
        </Card>

        <Card title="CUSTOM COLORS">
          <Skeleton
            height={20}
            color="#FFE0B2"
            highlightColor="#FF9800"
            duration={900}
            loading={loading}
          >
            <Text style={styles.name}>Fast orange shimmer</Text>
          </Skeleton>
        </Card>
      </SkeletonProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480, // keeps the layout phone-sized in the browser
    alignSelf: 'center',
    padding: 16,
    paddingTop: 56,
    gap: 10,
    backgroundColor: '#F5F6F8',
  },
  title: { fontSize: 20, fontWeight: '800', textAlign: 'center' },
  status: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 2 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 12, gap: 10 },
  cardTitle: { fontSize: 11, fontWeight: '700', color: '#999', letterSpacing: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 17 },
  name: { fontSize: 15, fontWeight: '700' },
  sub: { fontSize: 13, color: '#555' },
  loadedCard: {
    height: 110,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
