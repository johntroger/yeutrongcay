-- ==========================================================
-- BẢN MIGRATION 010: BỔ SUNG NGÀNH HÀNG THỨ 10 - BẢO QUẢN RAU CỦ QUẢ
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
        'endemic',
        'preservation'
    ) NOT NULL;

INSERT IGNORE INTO migrations_history (migration_name) VALUES ('010_expand_preservation_category.sql');
