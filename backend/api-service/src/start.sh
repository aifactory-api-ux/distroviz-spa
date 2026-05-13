#!/bin/sh
set -e

echo "Starting DistroViz API service..."

if [ -f .env ]; then
  echo "Loading environment from .env"
  set -a
  . .env
  set +a
fi

npm run dev
