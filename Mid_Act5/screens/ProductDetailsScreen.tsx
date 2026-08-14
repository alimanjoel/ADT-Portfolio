import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '../styles';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export default function ProductDetailsScreen({ route }: Props) {
  const { product } = route.params;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.detailsContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.detailsImageBox}>
          <Image
            source={{ uri: product.thumbnail }}
            style={styles.detailsImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
        </View>

        <Text style={styles.detailsTitle}>{product.title}</Text>
        <Text style={styles.detailsPrice}>${product.price.toFixed(2)}</Text>
        <Text style={styles.detailsDescription}>{product.description}</Text>

        <Text style={styles.sectionTitle}>Additional Information</Text>

        <View style={styles.detailsCard}>
          <Detail label="Brand" value={product.brand || 'Not listed'} />
          <Detail label="Stock" value={`${product.stock} items`} />
          <Detail
            label="Discount"
            value={`${product.discountPercentage}%`}
          />
          <Detail label="Availability" value={product.availabilityStatus} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
