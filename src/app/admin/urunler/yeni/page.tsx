import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { createProduct } from '../../actions/productActions';

export default async function YeniUrunEklePage() {
    const { data: categories } = await supabase.from('categories').select('*');

    return (
        <div style={{ maxWidth: '800px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Link href="/admin/urunler">
                    <Button variant="ghost" size="sm" style={{ padding: '0.5rem' }}><ChevronLeft size={20} /></Button>
                </Link>
                <h1 className="title" style={{ marginBottom: 0 }}>Yeni Ürün Ekle</h1>
            </div>

            <form action={createProduct} style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="name" style={{ fontWeight: 500 }}>Ürün Adı</label>
                    <input required type="text" id="name" name="name" placeholder="Örn: Shimano Stella SW" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="category_id" style={{ fontWeight: 500 }}>Kategori</label>
                    <select required id="category_id" name="category_id" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
                        <option value="">Seçiniz</option>
                        {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="price" style={{ fontWeight: 500 }}>Fiyat (TL)</label>
                        <input required type="number" step="0.01" id="price" name="price" placeholder="0.00" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="stock" style={{ fontWeight: 500 }}>Stok Miktarı</label>
                        <input required type="number" id="stock" name="stock" placeholder="0" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="description" style={{ fontWeight: 500 }}>Açıklama</label>
                    <textarea id="description" name="description" rows={5} placeholder="Ürün özelliklerini giriniz..." style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="image" style={{ fontWeight: 500 }}>Ürün Fotoğrafı</label>
                    <input type="file" id="image" name="image" accept="image/*" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Önerilen: 500x500px, PNG veya JPG.</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                    <Button type="submit" size="lg">Ürünü Kaydet</Button>
                </div>

            </form>
        </div>
    );
}
