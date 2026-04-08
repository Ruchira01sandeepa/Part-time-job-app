import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';


export default function LoginScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* Title */}
            <Text style={styles.logo}>ShiftLog</Text>
            <Text style={styles.subtitle}>Find Part-Time Jobs Easily</Text>

            {/* Input Card */}
            <View style={styles.card}>
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#9CA3AF"
                    style={styles.input}
                />

                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                    style={styles.input}
                />

                {/* Login Button */}
                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={() => router.replace('/(tabs)')}
                >
                    <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                {/* Divider */}
                <Text style={styles.or}>— OR —</Text>

                {/* Google Button */}
                <TouchableOpacity style={styles.googleButton}>
                    <Text style={styles.googleText}>Continue with Google</Text>
                </TouchableOpacity>

                {/* Register Link */}
                <TouchableOpacity onPress={() => router.push('/SignUpScreen')}>
                    <Text style={styles.registerText}>
                        Don’t have an account? <Text style={styles.registerLink}>Sign Up</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// ==========================
// 🎨 STYLES
// ==========================

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        padding: 20,
    },

    logo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4F46E5',
        textAlign: 'center',
    },

    subtitle: {
        textAlign: 'center',
        color: '#6B7280',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },

    input: {
        backgroundColor: '#F3F4F6',
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        fontSize: 14,
    },

    loginButton: {
        backgroundColor: '#4F46E5',
        padding: 14,
        borderRadius: 20,
        alignItems: 'center',
        marginTop: 10,
    },

    loginText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 16,
    },

    or: {
        textAlign: 'center',
        marginVertical: 12,
        color: '#9CA3AF',
    },

    googleButton: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 14,
        borderRadius: 20,
        alignItems: 'center',
    },

    googleText: {
        color: '#111827',
        fontWeight: '500',
    },

    registerText: {
        textAlign: 'center',
        marginTop: 15,
        color: '#6B7280',
    },

    registerLink: {
        color: '#4F46E5',
        fontWeight: '600',
    },
});
