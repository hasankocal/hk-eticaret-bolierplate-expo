import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const router = useRouter();

    const handleLogin = () => {
        // Mock login logic
        router.replace('/(tabs)');
    };

    return (
        <SafeAreaView className="flex-1 bg-white px-6 justify-center">
            <View className="items-center mb-10">
                <View className="bg-orange-600 p-3 rounded-2xl mb-4">
                    <Ionicons name="cart-outline" size={40} color="white" />
                </View>
                <Text className="text-2xl font-bold text-gray-900">Giriş Yap</Text>
                <Text className="text-gray-500 mt-2">Alışverişin keyfini çıkarmaya başla</Text>
            </View>

            <View className="space-y-4">
                <View>
                    <Text className="text-gray-700 font-medium mb-1">E-Posta veya Telefon</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900"
                        placeholder="ornek@mail.com"
                        keyboardType="email-address"
                    />
                </View>

                <View>
                    <Text className="text-gray-700 font-medium mb-1">Şifre</Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900"
                        placeholder="••••••••"
                        secureTextEntry
                    />
                    <TouchableOpacity className="items-end mt-2">
                        <Text className="text-orange-600 font-medium text-sm">Şifremi Unuttum</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    onPress={handleLogin}
                    className="bg-orange-600 py-4 rounded-xl shadow-md active:bg-orange-700 mt-4"
                >
                    <Text className="text-white text-center font-bold text-lg">Giriş Yap</Text>
                </TouchableOpacity>
            </View>

            <View className="mt-8">
                <View className="flex-row items-center mb-6">
                    <View className="flex-1 h-px bg-gray-200"></View>
                    <Text className="mx-4 text-gray-400">veya</Text>
                    <View className="flex-1 h-px bg-gray-200"></View>
                </View>

                <View className="flex-row justify-center space-x-4">
                    <TouchableOpacity className="w-14 h-14 border border-gray-200 rounded-full justify-center items-center">
                        <Ionicons name="logo-google" size={24} color="#DB4437" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-14 h-14 border border-gray-200 rounded-full justify-center items-center">
                        <Ionicons name="logo-facebook" size={24} color="#4267B2" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-14 h-14 border border-gray-200 rounded-full justify-center items-center">
                        <Ionicons name="logo-apple" size={24} color="black" />
                    </TouchableOpacity>
                </View>
            </View>

            <View className="flex-row justify-center mt-10">
                <Text className="text-gray-500">Hesabın yok mu? </Text>
                <TouchableOpacity>
                    <Text className="text-orange-600 font-bold">Kayıt Ol</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
