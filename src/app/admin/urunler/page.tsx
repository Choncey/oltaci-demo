import { supabase } from '@/lib/supabase';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { deleteProduct } from '../actions/productActions';

export default async function UrunlerPage() {
    const { data: products } = await supabase
        .from('products')
        .select('*, categories(name)')
        .order('created_at', { ascending: false });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title">Ürün Yönetimi</h1>
                <Link href="/admin/urunler/yeni">
                    <Button leftIcon={<Plus size={18} />}>Yeni Ürün Ekle</Button>
                </Link>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                            <th style={{ padding: '1rem' }}>Ürün Adı</th>
                            <th style={{ padding: '1rem' }}>Kategori</th>
                            <th style={{ padding: '1rem' }}>Fiyat</th>
                            <th style={{ padding: '1rem' }}>Stok</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!products || products.length === 0 ? (
                            <tr>
                                <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    Henüz ürün eklenmemiş.
                                </td>
                            </tr>
                        ) : (
                            products.map((p) => (
                                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{p.name}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{p.categories?.name || '-'}</td>
                                    <td style={{ padding: '1rem' }}>{p.price} TL</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: 'var(--radius-full)',
                                            fontSize: '0.85rem',
                                            fontWeight: '600',
                                            backgroundColor: p.stock > 10 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                            color: p.stock > 10 ? 'var(--success)' : 'var(--danger)'
                                        }}>
                                            {p.stock} adet
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <Link href={`/admin/urunler/${p.id}`}>
                                            <Button variant="ghost" size="sm" style={{ color: 'var(--accent-color)' }}>Düzenle</Button>
                                        </Link>
                                        <form action={deleteProduct}>
                                            <input type="hidden" name="id" value={p.id} />
                                            <input type="hidden" name="image_url" value={p.image_url || ''} />
                                            <Button type="submit" variant="ghost" size="sm" style={{ color: 'var(--danger)' }}>
                                                <Trash2 size={16} />
                                            </Button>
                                        </form>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
