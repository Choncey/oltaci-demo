'use server';

import { supabase } from '@/lib/supabase';

export async function validateCartPrices(productIds: string[]) {
    if (!productIds || productIds.length === 0) return [];

    // Fetch latest price and stock for given products
    const { data, error } = await supabase
        .from('products')
        .select('id, price, stock')
        .in('id', productIds);

    if (error) {
        console.error("Cart validation error:", error);
        return [];
    }

    return data.map(p => ({
        product_id: p.id,
        price: p.price,
        stock: p.stock
    }));
}
