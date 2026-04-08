import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Alert,
} from 'react-native';

type Role = 'worker' | 'employer';

interface SignUpScreenProps {
    onBack: () => void;
    onSignUp: (data: SignUpData) => void;
    onGoogleSignUp: () => void;
    onLogin: () => void;
}

interface SignUpData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    role: Role;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({
    onBack,
    onSignUp,
    onGoogleSignUp,
    onLogin,
}) => {
    const router = useRouter();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<Role>('worker');
    const [showPassword, setShowPassword] = useState(false);

    const handleSignUp = () => {
        if (!firstName || !lastName || !email || !phone || !password) {
            Alert.alert('Missing fields', 'Please fill in all required fields.');
            return;
        }
        if (password.length < 8) {
            Alert.alert('Weak password', 'Password must be at least 8 characters.');
            return;
        }
        onSignUp({ firstName, lastName, email, phone, password, role });
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create account</Text>
                <Text style={styles.headerSubtitle}>Join thousands finding work near them</Text>
            </View>

            {/* Form card */}
            <ScrollView
                style={styles.card}
                contentContainerStyle={styles.cardContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Name row */}
                <View style={styles.row}>
                    <View style={[styles.fieldGroup, { flex: 1 }]}>
                        <Text style={styles.fieldLabel}>First name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Kamal"
                            placeholderTextColor="#9CA3AF"
                            value={firstName}
                            onChangeText={setFirstName}
                            autoCapitalize="words"
                            returnKeyType="next"
                        />
                    </View>
                    <View style={[styles.fieldGroup, { flex: 1 }]}>
                        <Text style={styles.fieldLabel}>Last name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Perera"
                            placeholderTextColor="#9CA3AF"
                            value={lastName}
                            onChangeText={setLastName}
                            autoCapitalize="words"
                            returnKeyType="next"
                        />
                    </View>
                </View>

                {/* Email */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Email address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="you@example.com"
                        placeholderTextColor="#9CA3AF"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        returnKeyType="next"
                    />
                </View>

                {/* Phone */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Phone number</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="+94 77 123 4567"
                        placeholderTextColor="#9CA3AF"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                        returnKeyType="next"
                    />
                </View>

                {/* Password */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Password</Text>
                    <View style={styles.passwordWrapper}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginBottom: 0 }]}
                            placeholder="Min. 8 characters"
                            placeholderTextColor="#9CA3AF"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            returnKeyType="done"
                        />
                        <TouchableOpacity
                            style={styles.eyeBtn}
                            onPress={() => setShowPassword(!showPassword)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Role selector */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>I want to</Text>
                    <View style={styles.roleRow}>
                        <TouchableOpacity
                            style={[styles.roleBtn, role === 'worker' && styles.roleBtnActive]}
                            onPress={() => setRole('worker')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.roleIcon}>💼</Text>
                            <Text style={[styles.roleText, role === 'worker' && styles.roleTextActive]}>
                                Find work
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.roleBtn, role === 'employer' && styles.roleBtnActive]}
                            onPress={() => setRole('employer')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.roleIcon}>🏢</Text>
                            <Text style={[styles.roleText, role === 'employer' && styles.roleTextActive]}>
                                Hire staff
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Create account button */}
                <TouchableOpacity style={styles.signupBtn} onPress={handleSignUp} activeOpacity={0.85}>
                    <Text style={styles.signupBtnText}>Create account</Text>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or sign up with</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* Google button */}
                <TouchableOpacity style={styles.googleBtn} onPress={onGoogleSignUp} activeOpacity={0.85}>
                    <Text style={styles.googleBtnText}>🔵  Continue with Google</Text>
                </TouchableOpacity>

                {/* Login link */}
                <TouchableOpacity
                    onPress={() => router.push('/login')}
                    activeOpacity={0.7}
                >
                    <Text style={styles.loginText}>
                        Already Registered?{' '}
                        <Text style={styles.loginLink}>Log in</Text>
                    </Text>
                </TouchableOpacity>

                {/* Terms */}
                <Text style={styles.terms}>
                    By signing up you agree to our{' '}
                    <Text style={styles.termsLink}>Terms of Service</Text>
                    {' '}and{' '}
                    <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4F46E5',
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 56 : 32,
        paddingBottom: 36,
        paddingHorizontal: 20,
    },
    backBtn: {
        marginBottom: 16,
    },
    backText: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.65)',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#fff',
    },
    headerSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.65)',
        marginTop: 4,
    },
    card: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -20,
    },
    cardContent: {
        padding: 22,
        paddingBottom: 40,
        gap: 14,
    },
    row: {
        flexDirection: 'row',
        gap: 10,
    },
    fieldGroup: {
        gap: 4,
    },
    fieldLabel: {
        fontSize: 11,
        color: '#6B7280',
        fontWeight: '600',
        letterSpacing: 0.3,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    input: {
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingHorizontal: 13,
        paddingVertical: Platform.OS === 'ios' ? 12 : 9,
        fontSize: 14,
        color: '#111827',
        marginBottom: 2,
    },
    passwordWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingRight: 12,
        overflow: 'hidden',
    },
    eyeBtn: {
        paddingLeft: 8,
    },
    eyeText: {
        fontSize: 16,
    },
    roleRow: {
        flexDirection: 'row',
        gap: 10,
    },
    roleBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: '#E5E7EB',
        backgroundColor: '#fff',
        alignItems: 'center',
        gap: 4,
    },
    roleBtnActive: {
        borderColor: '#4F46E5',
        backgroundColor: '#EEEDFE',
    },
    roleIcon: {
        fontSize: 20,
    },
    roleText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#6B7280',
    },
    roleTextActive: {
        color: '#4338CA',
    },
    signupBtn: {
        backgroundColor: '#4F46E5',
        borderRadius: 28,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 4,
    },
    signupBtnText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#fff',
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginVertical: 2,
    },
    dividerLine: {
        flex: 1,
        height: 0.5,
        backgroundColor: '#E5E7EB',
    },
    dividerText: {
        fontSize: 12,
        color: '#9CA3AF',
    },
    googleBtn: {
        borderWidth: 0.5,
        borderColor: '#E5E7EB',
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    googleBtnText: {
        fontSize: 14,
        color: '#374151',
        fontWeight: '500',
    },
    loginRow: {
        alignItems: 'center',
        marginTop: 4,
    },

    loginTextBold: {
        color: '#4F46E5',
        fontWeight: '600',
    },
    terms: {
        textAlign: 'center',
        fontSize: 11,
        color: '#9CA3AF',
        lineHeight: 18,
    },
    termsLink: {
        color: '#4F46E5',
    },
    loginText: {
        textAlign: 'center',
        color: '#6B7280',
        marginTop: 15,
    },

    loginLink: {
        color: '#4F46E5',
        fontWeight: '600',
    },
});

export default SignUpScreen;
