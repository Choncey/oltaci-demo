'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import { ShoppingCart, Plus, Minus } from 'lucide-react';


type ProductParams = {
    id: string;
    name: string;
    price: number;
    image_url: string | null;
    slug: string;
    stock: number;
};

export default function AddToCartButton({ product }: { product: ProductParams }) {
    const addItem = useCartStore(state => state.addItem);
    const [isAdded, setIsAdded] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (product.stock > 0 && quantity > 0 && quantity <= product.stock) {
            addItem({
                product_id: product.id,
                name: product.name,
                price: product.price,
                image_url: product.image_url,
                slug: product.slug,
                quantity: quantity
            });

            setIsAdded(true);
            setQuantity(1); // Reset after adding
            setTimeout(() => setIsAdded(false), 2000);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
            {product.stock > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Miktar:</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.25rem 0.5rem' }}>
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}
                            disabled={quantity <= 1}
                        >
                            <Minus size={16} />
                        </button>
                        <span style={{ fontSize: '1rem', width: '2rem', textAlign: 'center', fontWeight: 600 }}>{quantity}</span>
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}
                            disabled={quantity >= product.stock}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                </div>
            )}

            <Button
                size="lg"
                disabled={product.stock === 0}
                leftIcon={<ShoppingCart size={20} />}
                onClick={handleAddToCart}
                style={{
                    width: '100%',
                    backgroundColor: isAdded ? 'var(--success)' : undefined,
                    transition: 'background-color 0.3s'
                }}
            >
                {product.stock === 0
                    ? 'Stokta Yok'
                    : isAdded
                        ? 'Sepete Eklendi!'
                        : 'Sepete Ekle'}
            </Button>
        </div>
    );
}
