ALTER TABLE admin_users ADD COLUMN IF NOT EXISTS can_write BOOLEAN NOT NULL DEFAULT FALSE;
CREATE TABLE IF NOT EXISTS village_posts (
 id CHAR(36) PRIMARY KEY,
 author CHAR(36) NOT NULL REFERENCES admin_users(id),
 title VARCHAR(140) NOT NULL,
 content TEXT NOT NULL,
 status ENUM('pending','published','rejected','withdrawn') NOT NULL DEFAULT 'pending',
 reviewer CHAR(36) NULL REFERENCES admin_users(id),
 submitted DATETIME DEFAULT CURRENT_TIMESTAMP,
 reviewed DATETIME NULL,
 INDEX(status, reviewed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
