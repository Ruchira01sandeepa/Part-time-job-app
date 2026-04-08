import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput placeholder="Email" style={styles.input} />
            <TextInput placeholder="Password" secureTextEntry style={styles.input} />

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.replace('/(tabs)')}
            >
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 24, marginBottom: 20 },
    input: { backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 10 },
    button: { backgroundColor: '#4F46E5', padding: 12, borderRadius: 10, alignItems: 'center' },
    buttonText: { color: '#fff' }
});