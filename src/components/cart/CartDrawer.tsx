'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';
import { validateCartPrices } from '@/app/actions/cartActions';

export default function CartDrawer() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const { items, removeItem, updateQuantity, syncItems, getCartTotal, getCartCount } = useCartStore();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isOpen && items.length > 0) {
            const productIds = items.map(i => i.product_id);
            validateCartPrices(productIds).then(updates => {
                if (updates && updates.length > 0) {
                    syncItems(updates);
                }
            });
        }
    }, [isOpen]);

    const cartCount = getCartCount();
    const cartTotal = getCartTotal();

    return (
        <>
            {/* Cart Icon Button */}
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(true)} style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <ShoppingCart size={20} />
                    <span style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        backgroundColor: 'var(--accent-color)',
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        padding: '0.1rem 0.4rem',
                        borderRadius: '1rem',
                        minWidth: '20px',
                        textAlign: 'center'
                    }}>
                        {isMounted ? cartCount : 0}
                    </span>
                </div>
            </Button>

            {/* Backdrop */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 9998,
                        backdropFilter: 'blur(2px)'
                    }}
                />
            )}

            {/* Slide-over Drawer */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: 0,
                height: '100dvh',
                width: '100%',
                maxWidth: '400px',
                backgroundColor: 'var(--bg-primary)',
                zIndex: 9999,
                transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '-4px 0 15px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Alışveriş Sepeti ({isMounted ? cartCount : 0})</h2>
                    <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} style={{ padding: '0.5rem' }}>
                        <X size={20} />
                    </Button>
                </div>

                {/* Items */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                    {!isMounted || items.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '3rem' }}>
                            <ShoppingCart size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                            <p>{!isMounted ? 'Sepet yükleniyor...' : 'Sepetiniz şu an boş.'}</p>
                            <Button variant="outline" style={{ marginTop: '1rem' }} onClick={() => setIsOpen(false)}>
                                Alışverişe Devam Et
                            </Button>
                        </div>
                    ) : (
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {items.map(item => (
                                <li key={item.id} style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ position: 'relative', width: '80px', height: '80px', flexShrink: 0, backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                        {item.image_url ? (
                                            <Image src={item.image_url} alt={item.name} fill style={{ objectFit: 'cover' }} />
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Eksik</div>
                                        )}
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <Link href={`/urun/${item.slug}`} onClick={() => setIsOpen(false)} style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }} className="hover:text-accent">
                                                {item.name}
                                            </Link>
                                            <button onClick={() => removeItem(item.id)} style={{ color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.25rem' }}>
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }} disabled={item.quantity <= 1}>
                                                    <Minus size={14} />
                                                </button>
                                                <span style={{ fontSize: '0.85rem', width: '1.5rem', textAlign: 'center', color: 'var(--text-primary)' }}>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}>
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                            <span style={{ fontWeight: 600, color: 'var(--accent-color)' }}>{item.price * item.quantity} TL</span>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Footer */}
                {isMounted && items.length > 0 && (
                    <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 700 }}>
                            <span>Ara Toplam:</span>
                            <span style={{ color: 'var(--accent-color)' }}>{cartTotal.toFixed(2)} TL</span>
                        </div>
                        <Link href="/checkout" onClick={() => setIsOpen(false)}>
                            <Button size="lg" style={{ width: '100%' }}>
                                Güvenli Ödeme Adımına Geç
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
