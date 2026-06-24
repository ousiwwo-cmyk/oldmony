-- ============================================================
-- OLDEMONY — Supabase Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Categories
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name_ar VARCHAR(100) NOT NULL,
  name_fr VARCHAR(100),
  slug VARCHAR(100) UNIQUE NOT NULL,
  image TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name_ar VARCHAR(200) NOT NULL,
  name_fr VARCHAR(200),
  slug VARCHAR(200) UNIQUE NOT NULL,
  description_ar TEXT,
  description_fr TEXT,
  price DECIMAL(10,2) NOT NULL,
  old_price DECIMAL(10,2),
  images TEXT[] DEFAULT '{}',
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  sizes TEXT[] DEFAULT '{}',
  colors JSONB DEFAULT '[]',
  stock INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  is_new BOOLEAN DEFAULT false,
  is_sale BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Wilayat (Algerian states)
CREATE TABLE wilayat (
  id SERIAL PRIMARY KEY,
  code INTEGER UNIQUE NOT NULL,
  name_ar VARCHAR(100) NOT NULL,
  name_fr VARCHAR(100) NOT NULL,
  shipping_price DECIMAL(8,2) NOT NULL,
  is_active BOOLEAN DEFAULT true
);

-- Orders
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number VARCHAR(20) UNIQUE NOT NULL,
  customer_name VARCHAR(200) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  customer_phone2 VARCHAR(20),
  wilaya_id INTEGER REFERENCES wilayat(id),
  wilaya_name VARCHAR(100),
  commune VARCHAR(200),
  address_details TEXT,
  items JSONB NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  shipping_price DECIMAL(8,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Store settings
CREATE TABLE store_settings (
  id INTEGER DEFAULT 1 PRIMARY KEY,
  store_name_ar VARCHAR(200) DEFAULT 'أولدموني',
  store_name_en VARCHAR(200) DEFAULT 'OLDEMONY',
  store_phone VARCHAR(20),
  store_email VARCHAR(200),
  store_instagram VARCHAR(200),
  store_facebook VARCHAR(200),
  store_address TEXT,
  announcement_text TEXT,
  announcement_active BOOLEAN DEFAULT true,
  free_shipping_threshold DECIMAL(10,2),
  fb_pixel_id VARCHAR(50) DEFAULT NULL,
  fb_access_token TEXT DEFAULT NULL,
  fb_test_event_code VARCHAR(50) DEFAULT NULL,
  fb_pixel_active BOOLEAN DEFAULT false,
  meta_title VARCHAR(200),
  meta_description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Seed Wilayat (58 Algerian states)
-- ============================================================
INSERT INTO wilayat (code, name_ar, name_fr, shipping_price) VALUES
(1, 'أدرار', 'Adrar', 950),
(2, 'الشلف', 'Chlef', 650),
(3, 'الأغواط', 'Laghouat', 750),
(4, 'أم البواقي', 'Oum El Bouaghi', 650),
(5, 'باتنة', 'Batna', 650),
(6, 'بجاية', 'Béjaïa', 600),
(7, 'بسكرة', 'Biskra', 700),
(8, 'بشار', 'Béchar', 950),
(9, 'البليدة', 'Blida', 550),
(10, 'البويرة', 'Bouira', 600),
(11, 'تمنراست', 'Tamanrasset', 1100),
(12, 'تبسة', 'Tébessa', 700),
(13, 'تلمسان', 'Tlemcen', 750),
(14, 'تيارت', 'Tiaret', 700),
(15, 'تيزي وزو', 'Tizi Ouzou', 600),
(16, 'الجزائر', 'Alger', 500),
(17, 'الجلفة', 'Djelfa', 700),
(18, 'جيجل', 'Jijel', 650),
(19, 'سطيف', 'Sétif', 600),
(20, 'سعيدة', 'Saïda', 750),
(21, 'سكيكدة', 'Skikda', 650),
(22, 'سيدي بلعباس', 'Sidi Bel Abbès', 750),
(23, 'عنابة', 'Annaba', 600),
(24, 'قالمة', 'Guelma', 650),
(25, 'قسنطينة', 'Constantine', 600),
(26, 'المدية', 'Médéa', 600),
(27, 'مستغانم', 'Mostaganem', 700),
(28, 'المسيلة', 'M''Sila', 700),
(29, 'معسكر', 'Mascara', 700),
(30, 'ورقلة', 'Ouargla', 850),
(31, 'وهران', 'Oran', 650),
(32, 'البيض', 'El Bayadh', 850),
(33, 'إليزي', 'Illizi', 1100),
(34, 'برج بوعريريج', 'BBA', 600),
(35, 'بومرداس', 'Boumerdès', 550),
(36, 'الطارف', 'El Tarf', 650),
(37, 'تندوف', 'Tindouf', 1100),
(38, 'تيسمسيلت', 'Tissemsilt', 700),
(39, 'الوادي', 'El Oued', 800),
(40, 'خنشلة', 'Khenchela', 700),
(41, 'سوق أهراس', 'Souk Ahras', 650),
(42, 'تيبازة', 'Tipaza', 550),
(43, 'ميلة', 'Mila', 650),
(44, 'عين الدفلى', 'Aïn Defla', 600),
(45, 'النعامة', 'Naâma', 850),
(46, 'عين تموشنت', 'Aïn Témouchent', 700),
(47, 'غرداية', 'Ghardaïa', 850),
(48, 'غليزان', 'Relizane', 700),
(49, 'تيميمون', 'Timimoun', 1000),
(50, 'برج باجي مختار', 'BBM', 1100),
(51, 'أولاد جلال', 'Ouled Djellal', 800),
(52, 'بني عباس', 'Béni Abbès', 1000),
(53, 'عين صالح', 'In Salah', 1100),
(54, 'عين قزام', 'In Guezzam', 1100),
(55, 'توقرت', 'Touggourt', 850),
(56, 'جانت', 'Djanet', 1100),
(57, 'المغير', 'El M''Ghair', 850),
(58, 'المنيعة', 'El Meniaa', 950);

-- ============================================================
-- Seed default store settings
-- ============================================================
INSERT INTO store_settings (id, store_name_ar, store_name_en)
VALUES (1, 'أولدموني', 'OLDEMONY')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE wilayat ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

-- Products: public can read active, admin can do everything
CREATE POLICY "Public can read active products" ON products
  FOR SELECT USING (is_active = true);
CREATE POLICY "Admin can manage products" ON products
  FOR ALL USING (auth.role() = 'authenticated');

-- Categories: public can read active, admin can manage
CREATE POLICY "Public can read active categories" ON categories
  FOR SELECT USING (is_active = true);
CREATE POLICY "Admin can manage categories" ON categories
  FOR ALL USING (auth.role() = 'authenticated');

-- Wilayat: public can read, admin can manage
CREATE POLICY "Public can read wilayat" ON wilayat
  FOR SELECT USING (true);
CREATE POLICY "Admin can manage wilayat" ON wilayat
  FOR ALL USING (auth.role() = 'authenticated');

-- Orders: anyone can insert, admin can read/manage
CREATE POLICY "Anyone can insert orders" ON orders
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin can read orders" ON orders
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage orders" ON orders
  FOR ALL USING (auth.role() = 'authenticated');

-- Store settings: public can read, admin can manage
CREATE POLICY "Public can read store settings" ON store_settings
  FOR SELECT USING (true);
CREATE POLICY "Admin can manage store settings" ON store_settings
  FOR ALL USING (auth.role() = 'authenticated');
