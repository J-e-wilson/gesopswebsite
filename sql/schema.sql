-- GESOPS CMS schema (MySQL / MariaDB, matches XAMPP locally and cPanel in production).
-- Run once: `"C:\xampp\mysql\bin\mysql.exe" -u root < sql/schema.sql` (or import via phpMyAdmin).
-- Safe to re-run: every statement is guarded with IF NOT EXISTS.

CREATE DATABASE IF NOT EXISTS gesops_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gesops_cms;

-- ============================================================================
-- Admin accounts (named GESOPS staff logins — no public sign-up)
-- ============================================================================
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 0a. Homepage hero banner — a singleton (always exactly one row, id=1),
-- managed by a dedicated endpoint (api/hero-banner.php), not the generic
-- resource.php list engine. banner_image_url is optional: when empty, the
-- public site keeps rendering its crafted (non-photo) mockup instead.
-- ============================================================================
CREATE TABLE IF NOT EXISTS hero_banner (
  id INT PRIMARY KEY,
  ribbon_text VARCHAR(255) NOT NULL,
  headline VARCHAR(255) NOT NULL,
  headline_accent VARCHAR(255) DEFAULT NULL,
  subtext TEXT NOT NULL,
  primary_cta_label VARCHAR(100) NOT NULL,
  secondary_cta_label VARCHAR(100) NOT NULL,
  banner_image_url VARCHAR(500) DEFAULT NULL,
  banner_image_alt VARCHAR(255) DEFAULT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 0b. Homepage photo carousel (the community photo grid below the hero)
-- ============================================================================
CREATE TABLE IF NOT EXISTS carousel_slides (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image_url VARCHAR(500) NOT NULL UNIQUE,
  alt_text VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 1. Board members
-- ============================================================================
CREATE TABLE IF NOT EXISTS board_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  photo_url VARCHAR(500) DEFAULT NULL,
  is_institution TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 2. Management team
-- ============================================================================
CREATE TABLE IF NOT EXISTS management_team (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  photo_url VARCHAR(500) DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 3. Service providers (categories + providers within each)
-- ============================================================================
CREATE TABLE IF NOT EXISTS service_provider_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(255) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS service_providers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_category_company (category_id, company_name),
  CONSTRAINT fk_service_providers_category FOREIGN KEY (category_id) REFERENCES service_provider_categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- 4. District representatives (fixed zones, editable rep info)
-- ============================================================================
CREATE TABLE IF NOT EXISTS district_representatives (
  id INT AUTO_INCREMENT PRIMARY KEY,
  zone_name VARCHAR(255) NOT NULL UNIQUE,
  rep_name VARCHAR(255) DEFAULT NULL,
  rep_phone VARCHAR(50) DEFAULT NULL,
  rep_email VARCHAR(255) DEFAULT NULL,
  -- Nullable: only shown on the public site when rep_name is empty, so an
  -- admin filling in a real representative has no reason to fill this in too.
  -- The public page falls back to a standard message when it's empty.
  note TEXT DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 5. Past trustees
-- ============================================================================
CREATE TABLE IF NOT EXISTS past_trustees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  appointed VARCHAR(50) NOT NULL,
  exited VARCHAR(50) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_name_appointed (name, appointed)
) ENGINE=InnoDB;

-- ============================================================================
-- 6. Annual reports
-- ============================================================================
CREATE TABLE IF NOT EXISTS annual_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL UNIQUE,
  group_label VARCHAR(100) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  file_size_label VARCHAR(50) DEFAULT NULL,
  published_date DATE DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 7. Member engagement reports (file_url optional: public site falls back to
--    the live listing page when a report hasn't had its file attached yet)
-- ============================================================================
CREATE TABLE IF NOT EXISTS member_engagement_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  group_label VARCHAR(100) NOT NULL,
  file_url VARCHAR(500) DEFAULT NULL,
  file_size_label VARCHAR(50) DEFAULT NULL,
  published_date DATE DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_title_date (title, published_date)
) ENGINE=InnoDB;

-- ============================================================================
-- 8. Forms
-- ============================================================================
CREATE TABLE IF NOT EXISTS forms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL UNIQUE,
  group_label VARCHAR(100) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  file_size_label VARCHAR(50) DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================================
-- 9. News articles
-- ============================================================================
CREATE TABLE IF NOT EXISTS news_articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  tag VARCHAR(50) NOT NULL DEFAULT 'Announcement',
  published_date DATE NOT NULL,
  summary VARCHAR(300) DEFAULT NULL,
  body TEXT DEFAULT NULL,
  external_url VARCHAR(500) DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS support_tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  staff_id VARCHAR(60) NOT NULL,
  enquiry_type VARCHAR(40) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  ip_hash CHAR(64) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status_created (status, created_at),
  INDEX idx_ip_created (ip_hash, created_at)
) ENGINE=InnoDB;
