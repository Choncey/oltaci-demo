import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { updateProduct } from '../../actions/productActions';
import Image from 'next/image';

export default async function UrunDuzenlePage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const [{ data: product }, { data: categories }] = await Promise.all([
        supabase.from('products').select('*').eq('id', id).single(),
        supabase.from('categories').select('*')
    ]);

    if (!product) {
        notFound();
    }

    return (
        <div style={{ maxWidth: '800px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Link href="/admin/urunler">
                    <Button variant="ghost" size="sm" style={{ padding: '0.5rem' }}><ChevronLeft size={20} /></Button>
                </Link>
                <h1 className="title" style={{ marginBottom: 0 }}>Ürün Düzenle: {product.name}</h1>
            </div>

            <form action={updateProduct} style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <input type="hidden" name="id" value={product.id} />
                <input type="hidden" name="existing_image" value={product.image_url || ''} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="name" style={{ fontWeight: 500 }}>Ürün Adı</label>
                    <input required type="text" id="name" name="name" defaultValue={product.name} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="category_id" style={{ fontWeight: 500 }}>Kategori</label>
                    <select required id="category_id" name="category_id" defaultValue={product.category_id} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}>
                        <option value="">Seçiniz</option>
                        {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="price" style={{ fontWeight: 500 }}>Fiyat (TL)</label>
                        <input required type="number" step="0.01" id="price" name="price" defaultValue={product.price} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="stock" style={{ fontWeight: 500 }}>Stok Miktarı</label>
                        <input required type="number" id="stock" name="stock" defaultValue={product.stock} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="description" style={{ fontWeight: 500 }}>Açıklama</label>
                    <textarea id="description" name="description" rows={5} defaultValue={product.description || ''} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="image" style={{ fontWeight: 500 }}>Yeni Ürün Fotoğrafı Yükle (Değiştirmek isterseniz)</label>
                    {product.image_url && (
                        <div style={{ position: 'relative', width: '100px', height: '100px', marginBottom: '0.5rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                            <Image src={product.image_url} alt="Mevcut fotoğraf" fill style={{ objectFit: 'cover' }} />
                        </div>
                    )}
                    <input type="file" id="image" name="image" accept="image/*" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                    <Link href="/admin/urunler">
                        <Button type="button" variant="outline" size="lg">İptal</Button>
                    </Link>
                    <Button type="submit" size="lg">Değişiklikleri Kaydet</Button>
                </div>

            </form>
        </div>
    );
}
