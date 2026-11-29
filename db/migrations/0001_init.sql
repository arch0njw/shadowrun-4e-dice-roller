/*
  Track the applied migration version. D1 migrations don't roll back
  when a Worker deploy is rolled back. The worker needs a way to detect
  schema/code drift at runtime
 */
CREATE TABLE schema_info (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  applied_version INTEGER NOT NULL
);

INSERT INTO schema_info (id, applied_version) VALUES (1, 1);
