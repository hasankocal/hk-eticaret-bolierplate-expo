import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SERVICES = [
    { id: 1, name: 'Hızlı Market', color: 'bg-green-100', iconColor: '#16a34a', icon: 'basket' },
    { id: 2, name: 'Yemek', color: 'bg-orange-100', iconColor: '#ea580c', icon: 'restaurant' },
    { id: 3, name: 'Su & İçecek', color: 'bg-blue-100', iconColor: '#2563eb', icon: 'water' },
    { id: 4, name: 'Kasap', color: 'bg-red-100', iconColor: '#dc2626', icon: 'nutrition' },
];

export default function DiscoverScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="px-4 py-3 border-b border-gray-100">
                <Text className="text-xl font-bold text-gray-900">Trendyol Go</Text>
                <Text className="text-gray-500 text-sm">Yerel lezzetler ve market kapında</Text>
            </View>

            <ScrollView className="flex-1 p-4">
                {/* Services Grid */}
                <View className="flex-row flex-wrap justify-between">
                    {SERVICES.map(service => (
                        <TouchableOpacity key={service.id} className={`${service.color} w-[48%] p-4 rounded-2xl mb-4 h-32 justify-between active:scale-95 transition-all`}>
                            <Ionicons name={service.icon as any} size={32} color={service.iconColor} />
                            <Text className="font-bold text-lg text-gray-800">{service.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Featured Restaurant / Market */}
                <View className="mt-4">
                    <Text className="text-lg font-bold mb-3">Öne Çıkanlar</Text>
                    <TouchableOpacity className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm mb-4">
                        <Image source={require('../../assets/images/service_food.png')} className="w-full h-40 bg-orange-50" resizeMode="contain" />
                        <View className="p-3">
                            <Text className="font-bold text-base">Burger King</Text>
                            <Text className="text-green-600 font-medium text-sm">20-30 dk • 4.8 Yıldız</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
