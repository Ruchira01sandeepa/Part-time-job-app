import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function JobDetails() {
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={styles.title}>Delivery Rider</Text>
            <Text>Company ABC</Text>
            <Text>🕒 6PM - 10PM</Text>
            <Text>📍 Colombo</Text>
            <Text>💰 LKR 2000</Text>

            <TouchableOpacity style={styles.button}>
                <Text style={{ color: '#fff' }}>Apply Now</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    button: { backgroundColor: '#4F46E5', padding: 12, borderRadius: 10, marginTop: 10, alignItems: 'center' }
});