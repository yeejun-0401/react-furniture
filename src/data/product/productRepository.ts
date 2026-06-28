import { ProductType, Product } from "../../domain/product"

export interface ProductRepository{
    getProductCategories: () => Promise<ProductType[]>;
    getProducts: (type?: ProductType) => Promise<Product[]>;
    getProductById: (id: string) => Promise<Product | undefined>;
}