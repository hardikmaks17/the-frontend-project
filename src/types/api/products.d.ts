export interface IProductItem {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Array<{
    rating: number;
    comment: string;
    date: string; // ISO date string
    reviewerName: string;
    reviewerEmail: string;
  }>;
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    barcode: string;
    qrCode: string;
  };
  thumbnail: string;
  images: string[];
  quantity?: number;
}

export type ICategoryList = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];

export type IProductOrder = "asc" | "desc";
export type IProductSortBy = string;
export interface IProductPagination {
  limit: number;
  skip: number;
}

export interface IProductFilters {
  order?: IProductOrder;
  sortBy?: IProductSortBy;
  limit?: IProductPagination["limit"];
  skip?: IProductPagination["skip"];
  search?: string;
}

export interface IProductCategory extends IProductFilters {
  category: string;
}

export interface IProductAddCart {
  userId: number;
  products: IProductItem[];
}

export interface ICartItem
  extends Pick<
    IProductItem,
    "id" | "title" | "price" | "discountPercentage" | "thumbnail"
  > {
  quantity: number;
  total: number;
  discountedTotal: number;
}

export interface ICart {
  id: number;
  products: ICartItem[];
  // total: number;
  // discountedTotal: number;
  userId: number;
  // totalProducts: number;
  // totalQuantity: number;
}
