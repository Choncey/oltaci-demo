import { supabase } from '@/lib/supabase';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default async function AdminCategoriesPage() {
    const { data: categories } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title">Kategori Yönetimi</h1>
                <Button leftIcon={<Plus size={18} />}>Yeni Kategori Ekle</Button>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                            <th style={{ padding: '1rem' }}>Kategori Adı</th>
                            <th style={{ padding: '1rem' }}>URL Uzantısı</th>
                            <th style={{ padding: '1rem' }}>Açıklama</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!categories || categories.length === 0 ? (
                            <tr>
                                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    Henüz kategori eklenmemiş.
                                </td>
                            </tr>
                        ) : (
                            categories.map((c) => (
                                <tr key={c.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{c.name}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>/{c.slug}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{c.description || '-'}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <Button variant="ghost" size="sm" style={{ color: 'var(--accent-color)' }}>Düzenle</Button>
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
