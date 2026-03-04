'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import styles from './Checkout.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, ArrowLeft, Truck, ShieldCheck, CreditCard } from 'lucide-react';
import { createOrder } from '@/app/actions/orderActions';
import { supabase } from '@/lib/supabase';

export default function CheckoutPage() {
    const router = useRouter();
    const { items, getCartTotal, clearCart } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [user, setUser] = useState<any>(null);

    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        setIsMounted(true);

        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/auth?redirect=/checkout');
            } else {
                // Rol kontrolü için profili çek
                const { data: profileData } = await supabase
                    .from('user_profiles')
                    .select('role')
                    .eq('id', session.user.id)
                    .single();

                setProfile(profileData);
                setUser(session.user);
            }
        };

        checkUser();
    }, [router]);

    if (!isMounted) return null;

    if (profile?.role === 'admin') {
        return (
            <main className={`container ${styles.checkout}`} style={{ textAlign: 'center', padding: '10rem 0' }}>
                <ShieldCheck size={64} style={{ color: 'var(--accent-color)', margin: '0 auto 2rem' }} />
                <h1 style={{ marginBottom: '1rem' }}>Adminler Sipariş Veremez</h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Yönetici hesabı ile test siparişi oluşturulması engellenmiştir. Lütfen müşteri hesabı kullanın.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link href="/admin"><Button variant="outline">Admin Paneline Dön</Button></Link>
                    <Link href="/"><Button>Ana Sayfaya Git</Button></Link>
                </div>
            </main>
        );
    }

    if (items.length === 0) {
        return (
            <main className={`container ${styles.checkout}`}>
                <div className={styles.emptyState}>
                    <ShoppingBag size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.5 }} />
                    <h1 className={styles.title}>Sepetiniz Boş</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Sepetinizde ürün bulunmadığı için ödeme adımına geçemezsiniz.
                    </p>
                    <Link href="/">
                        <Button>Alışverişe Başla</Button>
                    </Link>
                </div>
            </main>
        );
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Form verilerini topla
        const formData = new FormData(e.currentTarget);
        const customerData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
        };

        try {
            const result = await createOrder(customerData, items, getCartTotal(), user?.id);

            if (result.success) {
                alert('Siparişiniz başarıyla alındı! Teşekkür ederiz.');
                clearCart();
                router.push('/');
            } else {
                alert(result.error);
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Bir hata oluştu, lütfen tekrar deneyin.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className={`container ${styles.checkout}`}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={16} /> Geri Dön
            </Link>

            <h1 className={styles.title}>Ödeme Adımı</h1>

            <div className={styles.layout}>
                {/* Sol Taraf: Form */}
                <form id="checkout-form" onSubmit={handleSubmit}>
                    <div className={styles.card}>
                        <h2 className={styles.sectionTitle}>Teslimat Bilgileri</h2>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Ad</label>
                                <input name="firstName" type="text" required className={styles.input} placeholder="Adınız" defaultValue={user?.user_metadata?.full_name?.split(' ')[0] || ''} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Soyad</label>
                                <input name="lastName" type="text" required className={styles.input} placeholder="Soyadınız" defaultValue={user?.user_metadata?.full_name?.split(' ').slice(1).join(' ') || ''} />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>E-posta</label>
                                <input name="email" type="email" required className={styles.input} placeholder="ornek@mail.com" defaultValue={user?.email || ''} readOnly={!!user?.email} />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Telefon</label>
                                <input name="phone" type="tel" required className={styles.input} placeholder="05XX XXX XX XX" />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Adres</label>
                                <textarea name="address" required className={styles.textarea} placeholder="Mahalle, Sokak, No, Daire..."></textarea>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Şehir</label>
                                <input name="city" type="text" required className={styles.input} placeholder="Şehir" />
                            </div>
                        </div>

                        <div style={{ marginTop: '2.5rem' }}>
                            <h2 className={styles.sectionTitle}>Ödeme Yöntemi</h2>
                            <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-color)' }}>
                                <CreditCard color="var(--accent-color)" />
                                <div>
                                    <span style={{ fontWeight: 600, display: 'block' }}>Kapıda Nakit / Kart</span>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Ödemeyi teslimat anında yapabilirsiniz.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>

                {/* Sağ Taraf: Özet */}
                <aside className={styles.card}>
                    <h2 className={styles.sectionTitle}>Sipariş Özeti</h2>
                    <div className={styles.summaryList}>
                        {items.map(item => (
                            <div key={item.id} className={styles.summaryItem}>
                                <div style={{ width: '50px', height: '50px', position: 'relative', borderRadius: '4px', overflow: 'hidden' }}>
                                    <Image src={item.image_url || '/placeholder.png'} alt={item.name} fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div className={styles.summaryItemInfo}>
                                    <span className={styles.summaryItemName}>{item.name}</span>
                                    <span className={styles.summaryItemMeta}>{item.quantity} Adet x {item.price} TL</span>
                                </div>
                                <span style={{ fontWeight: 600 }}>{item.price * item.quantity} TL</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.totals}>
                        <div className={styles.totalRow}>
                            <span>Ara Toplam</span>
                            <span>{getCartTotal()} TL</span>
                        </div>
                        <div className={styles.totalRow}>
                            <span>Kargo</span>
                            <span style={{ color: 'var(--success)' }}>Ücretsiz</span>
                        </div>
                        <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                            <span>Toplam</span>
                            <span>{getCartTotal()} TL</span>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        form="checkout-form"
                        size="lg"
                        style={{ width: '100%', marginTop: '2rem' }}
                        isLoading={isSubmitting}
                    >
                        Siparişi Tamamla
                    </Button>

                    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            <Truck size={18} /> 2-4 İş Gününde Teslimat
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            <ShieldCheck size={18} /> %100 Güvenli Alışveriş
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
}
