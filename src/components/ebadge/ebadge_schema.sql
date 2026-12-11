-- ============================================================================
-- Dedicated Database Schema for F2 AI eBadge (Orders & Applications)
-- ============================================================================

CREATE TABLE IF NOT EXISTS ebadge_orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50) UNIQUE NOT NULL COMMENT 'Unique order reference e.g. EBDG-20261129-001',

    -- Customer Details
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,

    -- Order Details
    tier_id VARCHAR(30) DEFAULT 'single' COMMENT 'single | duo | bulk',
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,

    -- Delivery Address
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),

    -- PayU Payment Details
    payment_gateway VARCHAR(50) DEFAULT 'PayU',
    payu_txnid VARCHAR(100) UNIQUE COMMENT 'Transaction ID sent to PayU',
    payment_id VARCHAR(100) COMMENT 'PayU mihpayid / gateway payment reference',
    payment_status ENUM('PENDING', 'SUCCESS', 'FAILED', 'REFUNDED') DEFAULT 'PENDING',
    payment_response JSON COMMENT 'Full PayU callback payload',

    -- Fulfillment & Speed Post Tracking
    order_status ENUM('PENDING', 'CONFIRMED', 'PROCESSING', 'PACKING', 'SHIPPED', 'DISPATCHED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    tracking_number VARCHAR(100) NULL COMMENT 'India Post Speed Post consignment number',
    shipment_location VARCHAR(255) NULL COMMENT 'Current shipment hub or transit location',
    expected_delivery_date VARCHAR(30) NULL COMMENT 'Expected delivery date YYYY-MM-DD',
    tracking_url VARCHAR(500) NULL COMMENT 'Optional courier tracking link',

    -- Customization
    custom_message TEXT COMMENT 'Custom text to display on badge',
    custom_image_url VARCHAR(500) COMMENT 'Uploaded custom image URL',

    -- Admin
    admin_notes TEXT,

    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_ebadge_email (email),
    INDEX idx_ebadge_phone (phone),
    INDEX idx_ebadge_tracking_number (tracking_number),
    INDEX idx_ebadge_payment_status (payment_status),
    INDEX idx_ebadge_order_status (order_status),
    INDEX idx_ebadge_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='F2 AI eBadge purchase orders';

CREATE TABLE IF NOT EXISTS ebadge_applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    application_id VARCHAR(50) UNIQUE NOT NULL COMMENT 'Unique application reference e.g. EAPP-20261129-001',

    -- Applicant Details
    name VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    organization VARCHAR(200),

    -- Requirement Details
    quantity_required INT DEFAULT 1,
    use_case VARCHAR(100) COMMENT 'events | corporate | personal | reseller',
    custom_branding_notes TEXT,
    message TEXT,

    -- Status
    status ENUM('NEW', 'CONTACTED', 'QUOTED', 'CONVERTED', 'CLOSED') DEFAULT 'NEW',
    admin_notes TEXT,

    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_eapp_email (email),
    INDEX idx_eapp_status (status),
    INDEX idx_eapp_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='F2 AI eBadge bulk enquiries and custom applications';

