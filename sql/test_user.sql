SELECT current_database(), current_user;

-- kiểm tra list table
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- kiểm ttra lịch sử migration
SELECT installed_rank,
       version,
       description,
       script,
       checksum,
       success
FROM flyway_schema_history
ORDER BY installed_rank;

SELECT indexname, indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'users';
  
SELECT * from users;