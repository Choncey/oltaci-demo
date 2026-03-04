import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import Image from 'next/image';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;

    // Fetch specific category
    const { data: category } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', resolvedParams.slug)
        .single();

    if (!category) {
        notFound();
    }

    // Fetch products in this category
    const { data: products } = await supabase
        .from('products')
        .select('*')
        .eq('category_id', category.id);

    return (
        <div className="container" style={{ paddingTop: "4rem", minHeight: "60vh" }}>
            <h1 className="title">{category.name}</h1>
            <p className="subtitle" style={{ marginBottom: "2rem" }}>{category.description}</p>

            {(!products || products.length === 0) ? (
                <div style={{
                    padding: "3rem",
                    textAlign: "center",
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px dashed var(--border-color)",
                    borderRadius: "var(--radius-lg)"
                }}>
                    <p>Bu kategoride henüz ürün bulunmamaktadır.</p>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "2rem" }}>
                    {products.map(p => (
                        <Link href={`/urun/${p.slug}`} key={p.id} style={{ border: "1px solid var(--border-color)", padding: "1rem", borderRadius: "var(--radius-md)", display: 'block', transition: 'transform 0.2s', backgroundColor: 'var(--bg-secondary)' }}>
                            <div style={{ position: 'relative', width: '100%', aspectRatio: '1', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', overflow: 'hidden' }}>
                                {p.image_url ? (
                                    <Image src={p.image_url} alt={p.name} fill style={{ objectFit: 'contain' }} />
                                ) : (
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>Görsel Yok</div>
                                )}
                            </div>
                            <h3>{p.name}</h3>
                            <p style={{ color: "var(--accent-color)", fontWeight: "bold", fontSize: "1.2rem", marginTop: "0.5rem" }}>{p.price} TL</p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
