'use client';

import { useState } from 'react';
import { updateOrderStatus } from '@/app/actions/orderActions';

const statuses = [
    { value: 'pending', label: 'Bekliyor', color: '#f59e0b' },
    { value: 'processing', label: 'Hazırlanıyor', color: '#3b82f6' },
    { value: 'shipped', label: 'Kargolandı', color: '#8b5cf6' },
    { value: 'delivered', label: 'Teslim Edildi', color: '#10b981' },
    { value: 'cancelled', label: 'İptal Edildi', color: '#ef4444' }
];

export default function StatusSelect({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
    const [status, setStatus] = useState(currentStatus);
    const [loading, setLoading] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value;
        setLoading(true);
        const result = await updateOrderStatus(orderId, newStatus);
        if (result.success) {
            setStatus(newStatus);
        } else {
            alert('Durum güncellenemedi!');
        }
        setLoading(false);
    };

    const currentColor = statuses.find(s => s.value === status)?.color || '#666';

    return (
        <select
            value={status}
            onChange={handleChange}
            disabled={loading}
            style={{
                backgroundColor: 'var(--bg-primary)',
                color: currentColor,
                border: `1px solid ${currentColor}44`,
                borderRadius: '2rem',
                padding: '0.4rem 1rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
                textAlign: 'center'
            }}
        >
            {statuses.map(s => (
                <option key={s.value} value={s.value} style={{ color: 'var(--text-primary)' }}>
                    {s.label}
                </option>
            ))}
        </select>
    );
}
