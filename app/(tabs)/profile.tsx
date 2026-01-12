import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MENU_ITEMS = [
    { label: 'Siparişlerim', icon: 'cube-outline' },
    { label: 'Değerlendirmelerim', icon: 'star-outline' },
    { label: 'İndirim Kuponlarım', icon: 'ticket-outline' },
    { label: 'Trendyol Cüzdanım', icon: 'wallet-outline', badge: '150 TL' },
    { label: 'Yardım', icon: 'help-circle-outline' },
    { label: 'Ayarlar', icon: 'settings-outline' },
];

export default function ProfileScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            {/* Header */}
            <View className="items-center py-6 border-b border-gray-100">
                <View className="w-24 h-24 rounded-full bg-orange-100 items-center justify-center mb-3">
                    <Text className="text-3xl font-bold text-orange-600">HK</Text>
                </View>
                <Text className="text-xl font-bold text-gray-900">Hasan Kocal</Text>
                <Text className="text-gray-500 text-sm">hasan@example.com</Text>
            </View>

            <ScrollView className="flex-1 py-4">
                {MENU_ITEMS.map((item, idx) => (
                    <TouchableOpacity key={idx} className="flex-row items-center px-6 py-4 border-b border-gray-50 active:bg-gray-50">
                        <View className="bg-gray-50 p-2 rounded-lg">
                            <Ionicons name={item.icon as any} size={22} color="#4b5563" />
                        </View>
                        <Text className="flex-1 ml-4 text-gray-700 font-medium text-base">{item.label}</Text>
                        {item.badge && (
                            <View className="bg-orange-100 px-2 py-1 rounded text-orange-700 mr-2">
                                <Text className="text-orange-700 text-xs font-bold">{item.badge}</Text>
                            </View>
                        )}
                        <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
                    </TouchableOpacity>
                ))}

                <TouchableOpacity className="flex-row items-center px-6 py-4 mt-4">
                    <Text className="text-red-500 font-medium">Çıkış Yap</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
