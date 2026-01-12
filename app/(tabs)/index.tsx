import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Mock Data
const STORIES = [
  { id: 1, name: 'Moda', image: require('../../assets/images/avatar.png') },
  { id: 2, name: 'Elektronik', image: require('../../assets/images/service_food.png') }, // Placeholder usage
  { id: 3, name: 'Ev', image: require('../../assets/images/avatar.png') },
  { id: 4, name: 'Spor', image: require('../../assets/images/avatar.png') },
  { id: 5, name: 'Süpermarket', image: require('../../assets/images/service_food.png') },
];

const PRODUCTS = [
  { id: 1, name: 'Premium Sneaker', price: '2.499 TL', rating: 4.8, image: require('../../assets/images/sneaker.png') },
  { id: 2, name: 'Akıllı Saat', price: '4.999 TL', rating: 4.9, image: require('../../assets/images/watch.png') },
  { id: 3, name: 'Spor Ayakkabı', price: '1.899 TL', rating: 4.5, image: require('../../assets/images/sneaker.png') },
  { id: 4, name: 'Dijital Saat', price: '3.299 TL', rating: 4.7, image: require('../../assets/images/watch.png') },
];

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <StatusBar style="dark" />

      {/* Header & Search */}
      <View className="px-4 py-2 bg-white pb-4 shadow-sm z-10">
        <View className="flex-row items-center justify-between mb-3">
          <View>
            <Text className="text-orange-600 font-bold text-lg">TrendShop</Text>
            <Text className="text-xs text-gray-500">İstanbul, Türkiye ▾</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={24} color="#374151" />
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center bg-gray-100 rounded-lg px-3 py-2.5">
          <Ionicons name="search" size={20} color="#9ca3af" />
          <TextInput
            className="flex-1 ml-2 text-gray-700 font-medium"
            placeholder="Marka, ürün veya kategori ara..."
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Stories */}
        <View className="py-4 bg-white mb-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-4">
            {STORIES.map(story => (
              <View key={story.id} className="mr-4 items-center">
                <View className="w-16 h-16 rounded-full border-2 border-orange-500 p-0.5 mb-1">
                  <Image source={story.image} className="w-full h-full rounded-full" />
                </View>
                <Text className="text-xs text-gray-700 font-medium">{story.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Banner */}
        <View className="mb-4">
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            <Image
              source={require('../../assets/images/banner.png')}
              style={{ width: width, height: 200 }}
              resizeMode="cover"
            />
            <Image
              source={require('../../assets/images/banner.png')}
              style={{ width: width, height: 200 }}
              resizeMode="cover"
            />
          </ScrollView>
        </View>

        {/* Quick Categories Grid (Mock) */}
        <View className="flex-row flex-wrap justify-between px-4 mb-4">
          {['İndirimler', 'Kuponlar', 'Çarkıfelek', 'Cüzdan'].map((cat, idx) => (
            <TouchableOpacity key={idx} className="w-[23%] aspect-square bg-white rounded-xl items-center justify-center shadow-sm mb-2">
              <Ionicons name="gift-outline" size={24} color="#ea580c" />
              <Text className="text-[10px] font-bold mt-1 text-gray-700">{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Flash Sales Header */}
        <View className="flex-row justify-between items-center px-4 mb-3">
          <Text className="text-lg font-bold text-gray-900">Çok Satanlar</Text>
          <Text className="text-orange-600 font-medium text-sm">Tümünü Gör</Text>
        </View>

        {/* Product Grid */}
        <View className="flex-row flex-wrap justify-between px-4 pb-20">
          {PRODUCTS.map(product => (
            <TouchableOpacity key={product.id} className="w-[48%] bg-white rounded-xl shadow-sm mb-4 overflow-hidden border border-gray-100">
              <View className="relative">
                <Image source={product.image} className="w-full h-40" resizeMode="cover" />
                <TouchableOpacity className="absolute top-2 right-2 bg-white/80 p-1.5 rounded-full shadow-sm">
                  <Ionicons name="heart-outline" size={16} color="black" />
                </TouchableOpacity>
              </View>
              <View className="p-3">
                <Text className="text-sm font-medium text-gray-800" numberOfLines={1}>{product.name}</Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons name="star" size={12} color="#f59e0b" />
                  <Text className="text-xs text-gray-500 ml-1">{product.rating}</Text>
                </View>
                <View className="flex-row justify-between items-center mt-2">
                  <Text className="text-base font-bold text-orange-600">{product.price}</Text>
                  <View className="bg-orange-100 w-6 h-6 rounded-full items-center justify-center">
                    <Ionicons name="add" size={16} color="#ea580c" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
