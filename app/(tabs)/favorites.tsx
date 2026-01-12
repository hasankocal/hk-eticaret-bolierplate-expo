import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAVORITES = [
    { id: 1, name: 'Premium Sneaker - Beyaz/Turuncu', price: '2.499 TL', image: require('../../assets/images/sneaker.png') },
    { id: 2, name: 'Akıllı Saat - Space Gray', price: '4.999 TL', image: require('../../assets/images/watch.png') },
];

export default function FavoritesScreen() {
    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-3 bg-white border-b border-gray-100">
                <Text className="text-lg font-bold text-gray-900">Favorilerim ({FAVORITES.length})</Text>
            </View>

            <FlatList
                data={FAVORITES}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View className="flex-row bg-white p-3 rounded-xl mb-3 shadow-sm">
                        <Image source={item.image} className="w-24 h-24 rounded-lg bg-gray-50" resizeMode="cover" />
                        <View className="flex-1 ml-3 justify-between py-1">
                            <View>
                                <Text className="font-medium text-gray-900 leading-5">{item.name}</Text>
                                <Text className="text-orange-600 font-bold mt-1 text-lg">{item.price}</Text>
                            </View>
                            <TouchableOpacity className="bg-orange-600 py-2 rounded-lg items-center">
                                <Text className="text-white font-bold text-xs">Sepete Ekle</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity className="absolute top-2 right-2">
                            <Ionicons name="close-circle" size={20} color="#9ca3af" />
                        </TouchableOpacity>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}
