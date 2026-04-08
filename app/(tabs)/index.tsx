import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const jobs = [
  { id: '1', title: 'Delivery Rider', time: '6PM - 10PM', salary: 'LKR 2000', location: 'Colombo' },
  { id: '2', title: 'Shop Assistant', time: '9AM - 1PM', salary: 'LKR 1500', location: 'Kelaniya' },
];

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => {
              router.push({
                pathname: '/job/[id]',
                params: { id: item.id },
              });
            }}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.time}</Text>
            <Text>{item.salary}</Text>
            <Text>{item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 10 },
  title: { fontWeight: 'bold' }
});