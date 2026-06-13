-- ==========================================================
-- BioTrack Pro / SaaS HrmAttendance COMPLETE NEW Database Schema
-- ==========================================================
-- Final multi-tenant schema with ALL tables including:
-- Companies, Plans, Requests, Users, Employees, Attendance,
-- Payroll, Face Recognition, Settings, and Audit Logs.
-- ==========================================================

CREATE DATABASE IF NOT EXISTS hrmattendencesaas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hrmattendencesaas;

-- ==========================================================
-- TABLE 1: companies (SaaS Tenants)
-- ==========================================================
CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    owner_name VARCHAR(150),
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(50),
    plan VARCHAR(100),
    employee_limit INT DEFAULT 0,
    status ENUM('active','inactive','trial','suspended') DEFAULT 'active',
    trial_expiry DATE,
    created_by INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================================
-- TABLE 2: company_requests (SaaS Onboarding)
-- ==========================================================
CREATE TABLE IF NOT EXISTS company_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    owner_name VARCHAR(150),
    email VARCHAR(150) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    plan VARCHAR(100),
    status ENUM('pending','approved','rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- TABLE 3: plans (SaaS Subscriptions)
-- ==========================================================
CREATE TABLE IF NOT EXISTS plans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price VARCHAR(50) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    description TEXT,
    features JSON,
    buttonText VARCHAR(50) DEFAULT 'Get Started',
    isPopular TINYINT(1) DEFAULT 0,
    created_by INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================================
-- TABLE 4: employees (Core Staff Profile)
-- ==========================================================
CREATE TABLE IF NOT EXISTS employees (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    company_id        INT,
    machine_id        VARCHAR(50) UNIQUE,                          -- ZKTeco biometric machine ID
    custom_id         VARCHAR(50) DEFAULT '',                      -- Human readable ID (EMP001)
    name              VARCHAR(100) NOT NULL,
    role              VARCHAR(50) DEFAULT 'employee',
    department        VARCHAR(100) DEFAULT 'General',
    shift             ENUM('Morning Shift','Evening Shift','Night Shift') DEFAULT 'Morning Shift',
    email             VARCHAR(150) UNIQUE,
    phone             VARCHAR(30) DEFAULT '',
    salary_rate       DECIMAL(10,2) DEFAULT 0.00,
    salary_type       ENUM('hourly','daily') DEFAULT 'hourly',
    status            ENUM('active','on_leave','terminated') DEFAULT 'active',
    joined_date       DATE,
    photo             LONGTEXT,                                    -- Profile image URL
    uif_number        VARCHAR(50) DEFAULT '',                      -- UIF Registration
    is_uif_registered TINYINT(1) DEFAULT 1,                       -- 1 = Yes, 0 = No
    advance_balance   DECIMAL(10,2) DEFAULT 0.00,                 -- Current debt/advance
    signature         LONGTEXT,                                    -- Base64 E-Signature
    created_by        INT,                                         -- Admin who added this record
    created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 5: users (Login Credentials & Superadmins)
-- ==========================================================
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    company_id  INT,
    employee_id INT,
    email       VARCHAR(150) UNIQUE NOT NULL,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(50) NOT NULL,
    name        VARCHAR(100) DEFAULT '',
    photo       LONGTEXT,
    created_by  INT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL
);

-- ==========================================================
-- TABLE 6: raw_logs (Biometric machine records)
-- ==========================================================
CREATE TABLE IF NOT EXISTS raw_logs (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    company_id      INT DEFAULT NULL,
    machine_user_id VARCHAR(50) NOT NULL,
    punch_time      DATETIME NOT NULL,
    device_sn       VARCHAR(100) DEFAULT '',
    is_processed    TINYINT(1) DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_machine_user (machine_user_id),
    INDEX idx_punch_time (punch_time),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 7: attendance (Processed daily logs for Reports)
-- ==========================================================
CREATE TABLE IF NOT EXISTS attendance (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    company_id    INT,
    employee_id   INT NOT NULL,
    date          DATE NOT NULL,
    in_time       DATETIME,
    out_time      DATETIME,
    total_hours   DECIMAL(10,2) DEFAULT 0.00,
    status        ENUM('present','absent','late','half_day') DEFAULT 'present',
    marked_by     INT,                                            -- Admin who manually marked
    holiday_name  VARCHAR(100),
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_attendance (employee_id, date),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 8: payroll (Salary cycle records)
-- ==========================================================
CREATE TABLE IF NOT EXISTS payroll (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    company_id        INT,
    employee_id       INT NOT NULL,
    cycle_start       DATE NOT NULL,
    cycle_end         DATE NOT NULL,
    total_hours       DECIMAL(10,2) DEFAULT 0.00,
    gross_earnings    DECIMAL(10,2) DEFAULT 0.00,
    base_salary       DECIMAL(10,2) DEFAULT 0.00,                 -- Legacy support
    deductions        DECIMAL(10,2) DEFAULT 0.00,
    uif_amount        DECIMAL(10,2) DEFAULT 0.00,                 -- 1% deduction
    advance_deduction DECIMAL(10,2) DEFAULT 0.00,                 -- Advance repayment
    overtime          DECIMAL(10,2) DEFAULT 0.00,
    net_salary        DECIMAL(10,2) DEFAULT 0.00,
    status            ENUM('pending','paid') DEFAULT 'pending',
    generated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    UNIQUE KEY unique_payroll_cycle (employee_id, cycle_start, cycle_end)
);

-- ==========================================================
-- TABLE 9: public_holidays
-- ==========================================================
CREATE TABLE IF NOT EXISTS public_holidays (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    holiday_date  DATE NOT NULL UNIQUE,
    holiday_name  VARCHAR(150) NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- TABLE 10: settings
-- ==========================================================
CREATE TABLE IF NOT EXISTS settings (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    company_id      INT,
    machine_ip      VARCHAR(50) DEFAULT NULL,
    machine_port    INT DEFAULT 4370,
    machine_alias   VARCHAR(100) DEFAULT 'Main Entrance',
    sync_interval   INT DEFAULT 30,
    late_deduction  TINYINT(1) DEFAULT 1,
    salary_cycle    VARCHAR(50) DEFAULT '15 Days Cycle',
    ot_multiplier   DECIMAL(4,2) DEFAULT 1.50,
    business_name   VARCHAR(255) DEFAULT 'BioTrack Pro',
    business_address TEXT,
    business_phone  VARCHAR(50) DEFAULT '',
    business_email  VARCHAR(100) DEFAULT '',
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 11: audit_logs
-- ==========================================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    company_id  INT DEFAULT NULL,
    admin_id    INT,
    action      VARCHAR(100) NOT NULL,
    target_id   INT,
    details     JSON,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 12: face_embeddings (Face Recognition Data)
-- ==========================================================
CREATE TABLE IF NOT EXISTS face_embeddings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT DEFAULT NULL,
    employee_id INT NOT NULL,
    descriptor JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_employee_face (employee_id),
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 13: face_logs (Face Recognition Verification Logs)
-- ==========================================================
CREATE TABLE IF NOT EXISTS face_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT DEFAULT NULL,
    employee_id INT NOT NULL,
    status ENUM('success', 'failure') NOT NULL,
    confidence DECIMAL(5,4) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ==========================================================
-- TABLE 14: unknown_attempts (Failed/Unknown Face Matches)
-- ==========================================================
CREATE TABLE IF NOT EXISTS unknown_attempts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT DEFAULT NULL,
    photo LONGTEXT,
    confidence DECIMAL(5,4),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);


-- ==========================================================
-- SEED DATA (Default Settings, Plans & Superadmin)
-- ==========================================================

-- Default Plans
INSERT IGNORE INTO plans (id, name, price, duration, description, features, buttonText, isPopular)
VALUES 
(1, 'Free Trial', '$0', '/ 7 days', 'Start your 7-day free trial.', '["Up to 10 Employees", "Basic Attendance"]', 'Start Free', 0),
(2, 'Standard Plan', '$49', '/ 1 month', 'Perfect for small teams.', '["Up to 50 Employees", "Payroll Management", "Basic Reports"]', 'Get Standard', 1),
(3, 'Premium Plan', '$99', '/ 2 months', 'Best value for growing companies.', '["Unlimited Employees", "GPS & Face Recognition", "Advanced Analytics", "Priority Support"]', 'Get Premium', 0);

-- Default Admin Login: admin@biotrack.com / admin123
INSERT IGNORE INTO users (id, email, password, role, name)
VALUES (1, 'admin@biotrack.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lkmG', 'admin', 'System Admin');
