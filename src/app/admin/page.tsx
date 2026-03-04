import { supabase } from '@/lib/supabase';
import { PackageOpen } from 'lucide-react';
import StatusSelect from '@/components/admin/StatusSelect';

export default async function AdminOrdersPage() {
    const { data: orders } = await supabase
        .from('orders')
        .select(`
            *,
            user_profiles(full_name, phone),
            order_items (
                *,
                products (*)
            )
        `)
        .order('created_at', { ascending: false });

    return (
        <div style={{ paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title">Sipariş Yönetimi</h1>
            </div>

            {!orders || orders.length === 0 ? (
                <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '3rem', textAlign: 'center' }}>
                    <PackageOpen size={48} style={{ color: 'var(--text-secondary)', margin: '0 auto 1rem auto' }} />
                    <h2 style={{ marginBottom: '0.5rem' }}>Geçmiş Sipariş Yok</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Henüz sitenizden bir ürün satın alınmamış.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map((order: any) => (
                        <div key={order.id} style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            {/* Order Header */}
                            <div style={{
                                padding: '1.25rem 1.5rem',
                                borderBottom: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(255,255,255,0.02)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-color)' }}>
                                        #{order.id.slice(0, 8).toUpperCase()}
                                    </span>
                                    <span style={{ margin: '0 0.75rem', color: 'var(--border-color)' }}>|</span>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        {new Date(order.created_at).toLocaleString('tr-TR')}
                                    </span>
                                </div>
                                <StatusSelect orderId={order.id} currentStatus={order.status} />
                            </div>

                            {/* Order Content */}
                            <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                                {/* Left: Products */}
                                <div>
                                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Ürünler</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        {order.order_items?.map((item: any) => (
                                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <div style={{ width: '40px', height: '40px', borderRadius: '4px', backgroundColor: 'var(--bg-secondary)', overflow: 'hidden', position: 'relative' }}>
                                                        {item.products?.image_url && <img src={item.products.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.products?.name}</div>
                                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.quantity} Adet x {item.price_at_time} TL</div>
                                                    </div>
                                                </div>
                                                <div style={{ fontWeight: 700 }}>{item.quantity * item.price_at_time} TL</div>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', textAlign: 'right' }}>
                                        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginRight: '1rem' }}>Genel Toplam:</span>
                                        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-color)' }}>{order.total_amount} TL</span>
                                    </div>
                                </div>

                                {/* Right: Customer Info */}
                                <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem' }}>
                                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Teslimat Bilgileri</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                            <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Müşteri & Adres:</div>
                                            <div style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
                                                {order.shipping_address.includes(' - ') ? (
                                                    order.shipping_address.split(' - ').map((part: string, i: number) => (
                                                        <div key={i} style={{ marginBottom: i === 0 ? '0.5rem' : '0' }}>
                                                            {i === 0 ? <strong style={{ color: 'var(--text-primary)' }}>{part}</strong> : part}
                                                        </div>
                                                    ))
                                                ) : (
                                                    order.shipping_address
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
