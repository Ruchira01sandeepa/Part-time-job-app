import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native';


const jobs = [
    { id: '1', title: 'Delivery Rider', time: '6PM - 10PM', salary: 'LKR 2000', location: 'Colombo' },
    { id: '2', title: 'Shop Assistant', time: '9AM - 1PM', salary: 'LKR 1500', location: 'Kelaniya' },
];

export const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <TextInput placeholder="🔍 Search jobs..." style={styles.search} />
            <Text style={styles.filter}>📍 Location Filter</Text>
            <Text style={styles.filter}>💰 Salary Filter</Text>

            <FlatList
                data={jobs}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text>{item.time}</Text>
                        <Text>{item.salary}</Text>
                        <Text>{item.location}</Text>
                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Apply</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
};

// ---------------- JOB DETAILS ----------------

export const JobDetailsScreen = () => {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Delivery Rider</Text>
            <Text>ABC Company</Text>

            <Text>🕒 6PM - 10PM</Text>
            <Text>📍 Colombo</Text>
            <Text>💰 LKR 2000</Text>

            <Text style={{ marginTop: 10 }}>Description:</Text>
            <Text>Lorem ipsum dolor sit amet...</Text>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Apply Now</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

// ---------------- APPLICATIONS ----------------

export const ApplicationsScreen = () => {
    const data = [
        { id: '1', status: 'Pending' },
        { id: '2', status: 'Accepted' },
        { id: '3', status: 'Rejected' },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Applications</Text>
            {data.map((item) => (
                <View key={item.id} style={styles.card}>
                    <Text>Job #{item.id}</Text>
                    <Text>Status: {item.status}</Text>
                </View>
            ))}
        </View>
    );
};

// ---------------- COMPANY DASHBOARD ----------------

export const DashboardScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Posted Jobs</Text>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>+ Post New Job</Text>
            </TouchableOpacity>

            <View style={styles.card}>
                <Text>Delivery Rider</Text>
                <Text>Applicants: 12</Text>
                <Text>Status: Active</Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>View Applicants</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// ---------------- STYLES ----------------

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F9FAFB',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    search: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 10,
        marginBottom: 10,
    },
    filter: {
        marginBottom: 5,
        color: '#6B7280',
    },
    card: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#4F46E5',
        padding: 10,
        borderRadius: 10,
        marginTop: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
});
