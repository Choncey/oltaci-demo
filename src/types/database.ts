export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    image_url: string | null;
    created_at: string;
}

export interface Product {
    id: string;
    category_id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    stock: number;
    image_url: string | null;
    features: Record<string, string>;
    created_at: string;
}
