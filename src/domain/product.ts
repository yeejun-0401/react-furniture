export enum ProductType{
    Sofa,
    Table,
    Chair,
    Other,
}

export interface Product{
    id: string;
    name: string;
    type: ProductType;
    price: number;
    description: string;
    stock: number;
    size: string;
    deliveryInfo: string;
}
