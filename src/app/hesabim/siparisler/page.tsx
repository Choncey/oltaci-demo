'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Package, ShoppingBag, Calendar, MapPin, ChevronRight } from 'lucide-react';
import styles from './Orders.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function MyOrdersPage() {
    const router = useRouter();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const fetchOrders = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                router.push('/auth?redirect=/hesabim/siparisler');
                return;
            }

            setUser(session.user);

            // Siparişleri ve ürünlerini getir
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items (
                        *,
                        products (*)
                    )
                `)
                .eq('user_id', session.user.id)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching orders:', error);
            } else {
                setOrders(data || []);
            }
            setLoading(false);
        };

        fetchOrders();
    }, [router]);

    if (loading) {
        return (
            <div className={`container ${styles.container}`} style={{ textAlign: 'center', padding: '10rem 0' }}>
                <p>Yükleniyor...</p>
            </div>
        );
    }

    return (
        <main className={`container ${styles.container}`}>
            <header className={styles.header}>
                <h1 className={styles.title}>Siparişlerim</h1>
                <p className={styles.subtitle}>Geçmiş siparişlerinizi buradan takip edebilirsiniz.</p>
            </header>

            {orders.length === 0 ? (
                <div className={`${styles.card} ${styles.emptyState}`}>
                    <Package size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.5 }} />
                    <h2>Henüz bir siparişiniz yok.</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        En sevdiğiniz ekipmanları keşfetmeye ne dersiniz?
                    </p>
                    <Link href="/">
                        <Button>Alışverişe Başla</Button>
                    </Link>
                </div>
            ) : (
                <div className={styles.orderList}>
                    {orders.map((order) => (
                        <div key={order.id} className={styles.orderItem}>
                            <div className={styles.orderHeader}>
                                <div className={styles.orderMeta}>
                                    <div className={styles.metaGroup}>
                                        <span className={styles.metaLabel}>Sipariş No</span>
                                        <span className={styles.metaValue}>#{order.id.slice(0, 8).toUpperCase()}</span>
                                    </div>
                                    <div className={styles.metaGroup}>
                                        <span className={styles.metaLabel}>Tarih</span>
                                        <span className={styles.metaValue}>
                                            {new Date(order.created_at).toLocaleDateString('tr-TR')}
                                        </span>
                                    </div>
                                    <div className={styles.metaGroup}>
                                        <span className={styles.metaLabel}>Toplam</span>
                                        <span className={styles.metaValue} style={{ color: 'var(--accent-color)' }}>
                                            {order.total_amount} TL
                                        </span>
                                    </div>
                                </div>
                                <span className={`${styles.status} ${styles[`status_${order.status}`]}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className={styles.orderDetails}>
                                <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    <MapPin size={14} /> {order.shipping_address}
                                </div>

                                <div className={styles.products}>
                                    {order.order_items?.map((item: any) => (
                                        <div key={item.id} className={styles.productItem}>
                                            <div style={{ position: 'relative', width: '50px', height: '50px', flexShrink: 0, borderRadius: '4px', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)' }}>
                                                {item.products?.image_url ? (
                                                    <Image src={item.products.image_url} alt={item.products.name} fill style={{ objectFit: 'cover' }} />
                                                ) : (
                                                    <div style={{ background: '#eee', width: '100%', height: '100%' }} />
                                                )}
                                            </div>
                                            <div className={styles.productInfo}>
                                                <span className={styles.productName}>{item.products?.name}</span>
                                                <span className={styles.productPrice}>{item.quantity} Adet x {item.price_at_time} TL</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
