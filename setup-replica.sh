#!/bin/bash
set -e

echo "Setting up replica..."

# Remove existing data directory
rm -rf /var/lib/postgresql/data/*

# Create base backup from primary
until PGPASSWORD=replicator123 pg_basebackup \
    --pgdata=/var/lib/postgresql/data \
    --format=p \
    --write-recovery-conf \
    --slot=replication_slot \
    --host=postgres-primary \
    --port=5432 \
    --username=replicator \
    --progress \
    --verbose
do
    echo 'Waiting for primary to be ready...'
    sleep 5
done

echo "Base backup completed"

# Set proper permissions
chmod 0700 /var/lib/postgresql/data

# Create standby.signal
touch /var/lib/postgresql/data/standby.signal

# Start PostgreSQL
exec docker-entrypoint.sh postgres