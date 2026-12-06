-- ==========================================================
-- BẢN MIGRATION 008: MỞ RỘNG DANH MỤC 8 NGÀNH HÀNG SINH THÁI
-- Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
-- Bổ sung space, recycle, culinary, forest và multipurpose (MPTS)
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
        'multipurpose'
    ) NOT NULL;

INSERT IGNORE INTO migrations_history (migration_name) VALUES ('008_expand_plant_categories.sql');
