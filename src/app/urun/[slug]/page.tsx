import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import styles from './ProductDetail.module.css';
import AddToCartButton from '@/components/product/AddToCartButton';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;

    const { data: product } = await supabase
        .from('products')
        .select('*, categories(name, slug)')
        .eq('slug', resolvedParams.slug)
        .single();

    if (!product) {
        notFound();
    }

    return (
        <main className="container" style={{ padding: '2rem 1rem', minHeight: '80vh' }}>
            {/* Breadcrumb Area */}
            <div style={{ marginBottom: '2rem' }}>
                <Link href={`/kategori/${product.categories?.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontWeight: 500, transition: 'color 0.2s' }} className="hover:text-accent">
                    <ArrowLeft size={16} /> {product.categories?.name} Kategorisine Dön
                </Link>
            </div>

            <div className={styles.productGrid}>
                {/* Left Side: Product Image Array/Main Image */}
                <div className={styles.imageColumn}>
                    <div className={styles.mainImageWrapper}>
                        {product.image_url ? (
                            <Image
                                src={product.image_url}
                                alt={product.name}
                                fill
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                        ) : (
                            <div className={styles.imagePlaceholder}>Görsel Yok</div>
                        )}
                    </div>
                </div>

                {/* Right Side: Product Details */}
                <div className={styles.detailsColumn}>
                    <div className={styles.badge}>{product.categories?.name}</div>
                    <h1 className={styles.productTitle}>{product.name}</h1>
                    <div className={styles.priceContainer}>
                        <span className={styles.price}>{product.price} TL</span>
                        <span className={styles.stockStatus} data-in-stock={product.stock > 0}>
                            {product.stock > 0 ? `Stokta var (${product.stock})` : 'Tükendi'}
                        </span>
                    </div>

                    <p className={styles.description}>
                        {product.description || "Bu ürün için henüz açıklama girilmemiştir."}
                    </p>

                    <div className={styles.actions}>
                        <AddToCartButton product={{
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            stock: product.stock,
                            image_url: product.image_url,
                            slug: product.slug
                        }} />
                    </div>

                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <ShieldCheck size={20} className={styles.featureIcon} />
                            <div>
                                <h4>Orijinal Ürün Garantisi</h4>
                                <p>Tüm ürünlerimiz resmi distribütör garantilidir.</p>
                            </div>
                        </div>
                        <div className={styles.featureItem}>
                            <Truck size={20} className={styles.featureIcon} />
                            <div>
                                <h4>Ücretsiz Kargo</h4>
                                <p>1500 TL üzeri alışverişlerinizde kargo ücretsizdir.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
