#!/bin/bash
set -e

echo "Configuring primary database for replication..."

# Create replication user with scram-sha-256
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE USER replicator WITH REPLICATION ENCRYPTED PASSWORD 'replicator123';
    SELECT pg_create_physical_replication_slot('replication_slot');
EOSQL

# Update pg_hba.conf for replication
cat >> "$PGDATA/pg_hba.conf" <<EOF

# Replication connections
host    replication     replicator      postgres-replica                scram-sha-256
host    replication     replicator      0.0.0.0/0                       scram-sha-256
host    all             all             0.0.0.0/0                       scram-sha-256
EOF

# Reload configuration
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    SELECT pg_reload_conf();
EOSQL

echo "Primary database configured successfully"