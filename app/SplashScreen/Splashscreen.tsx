import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Dimensions,
    StatusBar,
} from 'react-native';

const { width } = Dimensions.get('window');

interface SplashScreenProps {
    onGetStarted: () => void;
    onLogin: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onGetStarted, onLogin }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(40)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

            <Animated.View
                style={[
                    styles.content,
                    { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
                ]}
            >
                {/* Logo */}
                <View style={styles.logoRing}>
                    <View style={styles.logoInner}>
                        <Text style={styles.logoIcon}>⚡</Text>
                    </View>
                </View>

                {/* Headline */}
                <Text style={styles.headline}>Find your{'\n'}next shift</Text>
                <Text style={styles.subtext}>
                    Flexible part-time jobs near you.{'\n'}Get hired today, paid fast.
                </Text>

                {/* Dot indicators */}
                <View style={styles.dotsRow}>
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>
            </Animated.View>

            {/* Bottom actions */}
            <Animated.View style={[styles.bottomActions, { opacity: fadeAnim }]}>
                <TouchableOpacity style={styles.getStartedBtn} onPress={onGetStarted} activeOpacity={0.85}>
                    <Text style={styles.getStartedText}>Get started</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={onLogin} activeOpacity={0.7}>
                    <Text style={styles.loginLink}>
                        Already have an account?{' '}
                        <Text style={styles.loginLinkBold}>Log in</Text>
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4F46E5',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 100,
        paddingBottom: 48,
        paddingHorizontal: 28,
    },
    content: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    logoRing: {
        width: 96,
        height: 96,
        borderRadius: 28,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    logoInner: {
        width: 64,
        height: 64,
        borderRadius: 18,
        backgroundColor: '#4F46E5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoIcon: {
        fontSize: 32,
        color: '#fff',
    },
    headline: {
        fontSize: 32,
        fontWeight: '600',
        color: '#fff',
        textAlign: 'center',
        lineHeight: 40,
        letterSpacing: -0.5,
    },
    subtext: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.65)',
        textAlign: 'center',
        marginTop: 12,
        lineHeight: 22,
    },
    dotsRow: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 40,
        alignItems: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    dotActive: {
        width: 24,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    bottomActions: {
        width: '100%',
        alignItems: 'center',
        gap: 16,
    },
    getStartedBtn: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 28,
        paddingVertical: 16,
        alignItems: 'center',
    },
    getStartedText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4F46E5',
    },
    loginLink: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
    },
    loginLinkBold: {
        color: '#fff',
        fontWeight: '600',
    },
});

export default SplashScreen;