'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function createOrder(customerData: any, items: any[], totalAmount: number, userId?: string) {
    try {
        // 1. Siparişi ana tabloya ekle
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert([
                {
                    user_id: userId,
                    total_amount: totalAmount,
                    status: 'pending',
                    shipping_address: `${customerData.firstName} ${customerData.lastName} - ${customerData.email} - ${customerData.phone} - ${customerData.address}, ${customerData.city}`,
                }
            ])
            .select()
            .single();

        if (orderError) throw orderError;

        // 2. Sipariş kalemlerini (Order Items) ekle
        const orderItems = items.map(item => ({
            order_id: order.id,
            product_id: item.product_id,
            quantity: item.quantity,
            price_at_time: item.price
        }));

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems);

        if (itemsError) throw itemsError;

        // 3. Stok güncellemesi (Azaltma)
        for (const item of items) {
            // Mevcut stoku al
            const { data: product } = await supabase
                .from('products')
                .select('stock')
                .eq('id', item.product_id)
                .single();

            if (product) {
                const newStock = Math.max(0, product.stock - item.quantity);
                await supabase
                    .from('products')
                    .update({ stock: newStock })
                    .eq('id', item.product_id);
            }
        }

        revalidatePath('/admin');
        revalidatePath('/admin/urunler');

        return { success: true, orderId: order.id };
    } catch (error: any) {
        console.error('Order creation error:', error);
        return { success: false, error: `Sipariş oluşturulurken bir hata oluştu: ${error.message || 'Bilinmeyen hata'}` };
    }
}

export async function updateOrderStatus(orderId: string, status: string) {
    try {
        const { error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', orderId);

        if (error) throw error;

        revalidatePath('/admin');
        revalidatePath('/hesabim/siparisler');

        return { success: true };
    } catch (error: any) {
        console.error('Update status error:', error);
        return { success: false, error: error.message };
    }
}

