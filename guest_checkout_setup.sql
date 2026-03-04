-- Sipariş tablosunu misafir alışverişine (Guest Checkout) uygun hale getirmek için 
-- şu kolonları eklememiz ve RLS politikasını güncellememiz gerekiyor.

-- 1. Kolonları ekle
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS customer_name TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS customer_email TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS customer_phone TEXT;

-- 2. Herkesin sipariş ekleyebilmesi için INSERT politikasını güncelle
-- (Gerçek projede buraya güvenlik önlemleri eklenmelidir, ancak şimdilik demo için serbest bırakıyoruz)
DROP POLICY IF EXISTS "Users can insert own orders" ON public.orders;
CREATE POLICY "Anyone can insert orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Users can insert own order items" ON public.order_items;
CREATE POLICY "Anyone can insert order items" ON public.order_items FOR INSERT WITH CHECK (true);
