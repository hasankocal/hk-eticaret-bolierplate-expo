import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ONBOARDING_STEPS = [
    {
        id: 1,
        title: "Binlerce Ürün",
        description: "Modadan elektroniğe, ev yaşamından süpermarkete aradığın her şey burada.",
        icon: "grid-outline",
        color: "text-orange-600"
    },
    {
        id: 2,
        title: "Güvenli Ödeme",
        description: "Kartvizitlerinizi güvenle saklayın, 3D Secure ile hızlı ve güvenli alışveriş yapın.",
        icon: "card-outline",
        color: "text-blue-600"
    },
    {
        id: 3,
        title: "Hızlı Teslimat",
        description: "Siparişleriniz en hızlı şekilde kapınızda. Kargo takibi ile anlık izleyin.",
        icon: "rocket-outline",
        color: "text-green-600"
    }
];

export default function OnboardingScreen() {
    const [step, setStep] = useState(0);
    const router = useRouter();

    const handleNext = () => {
        if (step < ONBOARDING_STEPS.length - 1) {
            setStep(step + 1);
        } else {
            router.replace('/auth/login');
        }
    };

    const handleSkip = () => {
        router.replace('/auth/login');
    };

    const currentStep = ONBOARDING_STEPS[step];

    return (
        <SafeAreaView className="flex-1 bg-white justify-between pb-10">
            <View className="flex-row justify-end p-6">
                <TouchableOpacity onPress={handleSkip}>
                    <Text className="text-gray-500 text-base font-medium">Atla</Text>
                </TouchableOpacity>
            </View>

            <Animated.View
                key={step}
                entering={FadeInRight.springify()}
                exiting={FadeOutLeft}
                className="items-center px-8"
            >
                <View className={`w-64 h-64 rounded-full bg-gray-50 items-center justify-center mb-10 shadow-sm border border-gray-100`}>
                    <Ionicons name={currentStep.icon as any} size={100} color="#ea580c" />
                </View>
                <Text className="text-3xl font-bold text-gray-900 text-center mb-4">{currentStep.title}</Text>
                <Text className="text-gray-500 text-center text-lg leading-6">{currentStep.description}</Text>
            </Animated.View>

            <View className="px-6 w-full">
                <View className="flex-row justify-center mb-8 space-x-2">
                    {ONBOARDING_STEPS.map((_, index) => (
                        <View
                            key={index}
                            className={`h-2 rounded-full transition-all ${index === step ? 'w-8 bg-orange-600' : 'w-2 bg-gray-200'}`}
                        />
                    ))}
                </View>

                <TouchableOpacity
                    onPress={handleNext}
                    className="bg-orange-600 py-4 rounded-xl shadow-md active:bg-orange-700"
                >
                    <Text className="text-white text-center font-bold text-lg">
                        {step === ONBOARDING_STEPS.length - 1 ? "Başla" : "Devam Et"}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
