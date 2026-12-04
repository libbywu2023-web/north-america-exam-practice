-- Register Spanish without enabling it for existing exams.
INSERT INTO languages (code, name, native_name, is_enabled, sort_order) VALUES ('es', 'Spanish', 'Español', 1, 5) ON CONFLICT(code) DO NOTHING;
