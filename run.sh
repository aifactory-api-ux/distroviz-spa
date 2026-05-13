#!/bin/bash
set -e

echo ">>> Starting DistroViz services..."

cd "$(dirname "$0")"

if ! command -v docker-compose &> /dev/null && ! command -v docker &> /dev/null; then
    echo "ERROR: Docker is not installed"
    exit 1
fi

echo ">>> Waiting for postgres to be ready..."
until docker-compose exec -T postgres pg_isready -U distroviz &> /dev/null; do
    sleep 1
done
echo ">>> PostgreSQL is ready"

echo ">>> Waiting for redis to be ready..."
until docker-compose exec -T redis redis-cli ping &> /dev/null; do
    sleep 1
done
echo ">>> Redis is ready"

echo ">>> Starting api service..."
docker-compose up -d api

echo ">>> All services started"
echo "    API: http://localhost:23001"
echo "    Postgres: localhost:25432"
echo "    Redis: localhost:26379"