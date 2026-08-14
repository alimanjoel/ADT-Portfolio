export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
  brand?: string;
  stock: number;
  discountPercentage: number;
  availabilityStatus: string;
};

export type RootStackParamList = {
  Products: undefined;
  ProductDetails: { product: Product };
};
