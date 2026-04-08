import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function Splash() {
    const router = useRouter();

    useEffect(() => {
        console.log("Splash loaded");

        setTimeout(() => {
            console.log("Navigating to login...");
            router.replace('/login');
        }, 2000);
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Loading...</Text>
        </View>
    );
}