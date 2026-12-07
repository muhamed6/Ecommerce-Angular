export interface IProduct {
  _id: string;
  id?: string;
  sold: number;
  images: string[];
  subcategory: object[];
  ratingsQuantity: number;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: Brand;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IProductsResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: IProduct[];
}
