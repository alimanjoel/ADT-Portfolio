import type { Product } from '../types/Product';

export type RootStackParamList = {
  Products: undefined;
  ProductDetails: {
    product: Product;
  };
};
