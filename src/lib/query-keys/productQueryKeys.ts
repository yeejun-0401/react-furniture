const KEY_PRODUCT = "product";
const KEY_CATEGORIES = "categories";
const KEY_DETAIL = "detail";


export interface ProductQueryKeysReturn{
    getProductCategories: () => readonly string[];
    getProducts: () => readonly string[];
    getProductsByType: (key: string) => readonly string[];
    getProductById: (key: string) => readonly string[];
}

export const ProductQueryKeys: ProductQueryKeysReturn = {
    getProducts: () => [KEY_PRODUCT] as const,
    getProductCategories: () => [KEY_PRODUCT, KEY_CATEGORIES] as const,
    getProductsByType: (type: string) => [KEY_PRODUCT, type] as const,
    getProductById: (id: string) => [KEY_DETAIL, KEY_DETAIL, id] as const,
} satisfies ProductQueryKeysReturn;