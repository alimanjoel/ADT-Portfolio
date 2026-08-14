import { useEffect, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, styles } from '../styles';
import type { Product, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Products'>;

export default function ProductsScreen({ navigation }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('https://dummyjson.com/products');

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const data = await response.json();
      setProducts(data.products);
    } catch {
      setError('Unable to load products. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading products...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Could not load products</Text>
          <Text style={styles.errorText}>{error}</Text>

          <Pressable
            onPress={getProducts}
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.brand}>SHELF.</Text>
            <Text style={styles.pageTitle}>Product Catalog</Text>
            <Text style={styles.pageText}>
              Products retrieved from a public REST API.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.productImage}
              resizeMode="contain"
            />

            <View style={styles.cardBody}>
              <View style={styles.metaRow}>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.rating}>★ {item.rating.toFixed(1)}</Text>
              </View>

              <Text style={styles.productName}>{item.title}</Text>

              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.bottomRow}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>

                <Pressable
                  onPress={() =>
                    navigation.navigate('ProductDetails', { product: item })
                  }
                  style={({ pressed }) => [
                    styles.detailsButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.detailsButtonText}>View Details</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
