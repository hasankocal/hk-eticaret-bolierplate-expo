import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CART_ITEMS = [
    { id: 1, name: 'Premium Sneaker', variant: '42 Numara', price: 2499, image: require('../../assets/images/sneaker.png'), qty: 1 },
];

export default function CartScreen() {
    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-3 bg-white border-b border-gray-100 flex-row justify-between items-center">
                <Text className="text-lg font-bold text-gray-900">Sepetim (1)</Text>
                <TouchableOpacity>
                    <Text className="text-orange-600 font-medium text-sm">Temizle</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={CART_ITEMS}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View className="bg-white p-4 rounded-xl mb-3 shadow-sm">
                        <View className="flex-row">
                            <Image source={item.image} className="w-20 h-20 rounded-lg bg-gray-50" resizeMode="cover" />
                            <View className="flex-1 ml-4 justify-between">
                                <View>
                                    <Text className="font-medium text-gray-900">{item.name}</Text>
                                    <Text className="text-gray-500 text-xs mt-1">{item.variant}</Text>
                                </View>
                                <View className="flex-row justify-between items-center mt-2">
                                    <Text className="text-gray-900 font-bold">{item.price.toLocaleString()} TL</Text>
                                    <View className="flex-row items-center bg-gray-100 rounded-lg overflow-hidden">
                                        <TouchableOpacity className="p-1 px-2"><Text>-</Text></TouchableOpacity>
                                        <Text className="px-2 font-medium">{item.qty}</Text>
                                        <TouchableOpacity className="p-1 px-2"><Text>+</Text></TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                )}
                ListFooterComponent={() => (
                    <View className="mt-4">
                        <View className="bg-white p-4 rounded-xl mb-4">
                            <View className="flex-row items-center border border-gray-200 rounded-lg px-3 py-2">
                                <Ionicons name="pricetag-outline" size={20} color="#ea580c" />
                                <TextInput placeholder="İndirim Kuponu" className="flex-1 ml-2 text-sm" />
                                <TouchableOpacity>
                                    <Text className="text-gray-400 font-medium text-xs">Uygula</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
            />

            <View className="bg-white p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                <View className="flex-row justify-between mb-4">
                    <Text className="text-gray-600">Toplam Tutar</Text>
                    <Text className="text-xl font-bold text-orange-600">2.499 TL</Text>
                </View>
                <TouchableOpacity className="bg-orange-600 py-4 rounded-xl items-center shadow-md active:bg-orange-700">
                    <Text className="text-white font-bold text-lg">Sepeti Onayla</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
