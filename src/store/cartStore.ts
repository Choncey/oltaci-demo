import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: string;
    product_id: string;
    name: string;
    price: number;
    quantity: number;
    image_url: string | null;
    slug: string;
}

interface CartStore {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'id'>) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    syncItems: (updates: { product_id: string; price: number; stock: number }[]) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartCount: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => {
                set((state) => {
                    const existingItem = state.items.find(i => i.product_id === item.product_id);
                    if (existingItem) {
                        return {
                            items: state.items.map(i =>
                                i.product_id === item.product_id
                                    ? { ...i, quantity: i.quantity + item.quantity }
                                    : i
                            )
                        };
                    }
                    return { items: [...state.items, { ...item, id: crypto.randomUUID() }] };
                });
            },
            removeItem: (id) => {
                set((state) => ({
                    items: state.items.filter(i => i.id !== id)
                }));
            },
            updateQuantity: (id, quantity) => {
                set((state) => ({
                    items: state.items.map(i =>
                        i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
                    )
                }));
            },
            syncItems: (updates) => {
                set((state) => {
                    let changed = false;
                    const syncedItems = state.items.map(oldItem => {
                        const update = updates.find(u => u.product_id === oldItem.product_id);
                        if (update) {
                            if (oldItem.price !== update.price || oldItem.quantity > update.stock) {
                                changed = true;
                                return {
                                    ...oldItem,
                                    price: update.price,
                                    // if stock is less than cart size, reduce it to stock
                                    quantity: Math.min(oldItem.quantity, Math.max(1, update.stock))
                                };
                            }
                        }
                        return oldItem;
                    });
                    return changed ? { items: syncedItems } : state;
                });
            },
            clearCart: () => set({ items: [] }),
            getCartTotal: () => {
                return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
            },
            getCartCount: () => {
                return get().items.length;
            }
        }),
        {
            name: 'olta-cart-storage', // saves to localStorage
        }
    )
);
