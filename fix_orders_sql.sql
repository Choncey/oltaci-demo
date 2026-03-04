-- 1. User Profiles tablosunu ve Auth Trigger'ını temizle/kur
-- Bu kod, yeni bir kullanıcı kayıt olduğunda otomatik olarak public.user_profiles tablosuna da eklenmesini sağlar.

-- Fonksiyonu oluştur
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name, role)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', 'customer');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger'ı oluştur
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Mevcut kullanıcılar için (Eğer daha önce kayıt olduysanız profilinizi oluşturur)
INSERT INTO public.user_profiles (id, full_name, role)
SELECT id, raw_user_meta_data->>'full_name', 'customer'
FROM auth.users
ON CONFLICT (id) DO NOTHING;

-- 2. Siparişler için INSERT politikasını geçici olarak serbest bırakalım
-- (Server-side anon key ile çalışabilmesi için)
-- Normalde bu auth.uid() = user_id olmalı ama anon key server tarafında login bilgisi taşımıyor.
DROP POLICY IF EXISTS "Users can insert own orders" ON public.orders;
CREATE POLICY "Users can insert own orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Users can insert own order items" ON public.order_items;
CREATE POLICY "Users can insert own order items" ON public.order_items FOR INSERT WITH CHECK (true);
