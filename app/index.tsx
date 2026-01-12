import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen() {
    const router = useRouter();
    const scale = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    useEffect(() => {
        scale.value = withSpring(1);

        // Mock loading/check
        const timer = setTimeout(() => {
            // Redirect to onboarding for now
            router.replace('/onboarding');
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <SafeAreaView className="flex-1 bg-orange-600 justify-center items-center">
            <Animated.View style={animatedStyle} className="items-center">
                <View className="bg-white p-4 rounded-full shadow-lg mb-4">
                    <Ionicons name="cart" size={48} color="#ea580c" />
                </View>
                <Text className="text-white text-3xl font-bold tracking-widest">TRENDSHOP</Text>
                <Text className="text-white/80 text-sm mt-2 font-medium">Modern Alışverişin Adresi</Text>
            </Animated.View>
        </SafeAreaView>
    );
}
