-- ==========================================================
-- BẢN MIGRATION 009: BỔ SUNG NGÀNH HÀNG THỨ 9 - ĐẶC HỮU VIỆT NAM
-- Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
-- ==========================================================

ALTER TABLE plants
    MODIFY COLUMN category ENUM(
        'herb',
        'fruit',
        'ornamental',
        'space',
        'recycle',
        'culinary',
        'forest',
        'multipurpose',
        'endemic'
    ) NOT NULL;

INSERT IGNORE INTO migrations_history (migration_name) VALUES ('009_expand_endemic_category.sql');
