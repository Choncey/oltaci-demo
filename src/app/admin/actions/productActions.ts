import { supabase } from '@/lib/supabase';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData: FormData) {
    'use server';

    const name = formData.get('name') as string;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const category_id = formData.get('category_id') as string;
    const price = parseFloat(formData.get('price') as string);
    const stock = parseInt(formData.get('stock') as string, 10);
    const description = formData.get('description') as string;
    const file = formData.get('image') as File | null;

    let image_url = null;

    if (file && file.size > 0 && file.name) {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

        try {
            const { error: uploadError } = await supabase.storage
                .from('product-images')
                .upload(fileName, file);

            if (!uploadError) {
                const { data } = supabase.storage.from('product-images').getPublicUrl(fileName);
                image_url = data.publicUrl;
            } else {
                console.error("Storage upload error:", uploadError);
            }
        } catch (err) {
            console.error("Storage upload exception:", err);
        }
    }

    const { error } = await supabase.from('products').insert([
        { name, slug, category_id, price, stock, description, image_url }
    ]);

    if (error) {
        console.error("Database insert error:", error);
    } else {
        revalidatePath('/admin/urunler');
        revalidatePath('/');
        revalidatePath(`/kategori/[slug]`, 'page');
        redirect('/admin/urunler');
    }
}

export async function deleteProduct(formData: FormData) {
    'use server';

    const id = formData.get('id') as string;
    const image_url = formData.get('image_url') as string;

    // Delete image from storage if exists
    if (image_url) {
        const fileName = image_url.split('/').pop();
        if (fileName) {
            await supabase.storage.from('product-images').remove([fileName]);
        }
    }

    // Delete product from DB
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (!error) {
        revalidatePath('/admin/urunler');
        revalidatePath('/');
    }
}

export async function updateProduct(formData: FormData) {
    'use server';

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const category_id = formData.get('category_id') as string;
    const price = parseFloat(formData.get('price') as string);
    const stock = parseInt(formData.get('stock') as string, 10);
    const description = formData.get('description') as string;
    const file = formData.get('image') as File | null;
    let image_url = formData.get('existing_image') as string;

    if (file && file.size > 0 && file.name) {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

        try {
            const { error: uploadError } = await supabase.storage
                .from('product-images')
                .upload(fileName, file);

            if (!uploadError) {
                const { data } = supabase.storage.from('product-images').getPublicUrl(fileName);
                image_url = data.publicUrl;
            }
        } catch (err) {
            console.error("Storage upload exception:", err);
        }
    }

    const { error } = await supabase.from('products').update({
        name, slug, category_id, price, stock, description, image_url
    }).eq('id', id);

    if (error) {
        console.error("Database update error:", error);
    } else {
        revalidatePath('/admin/urunler');
        revalidatePath('/');
        revalidatePath(`/urun/[slug]`, 'page');
        redirect('/admin/urunler');
    }
}
