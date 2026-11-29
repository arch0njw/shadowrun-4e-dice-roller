/*
 * Marks the applied schema version. D1 migrations don't roll back when a
 * Worker deploy is rolled back, so every later migration must stay
 * compatible with the previous Worker version rather than relying on a
 * matching rollback.
 */
CREATE TABLE schema_info (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  applied_version INTEGER NOT NULL
);

INSERT INTO schema_info (id, applied_version) VALUES (1, 1);
