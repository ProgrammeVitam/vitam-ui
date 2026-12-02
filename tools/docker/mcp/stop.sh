#!/bin/bash
set -e

# Fails (set -e) if Docker is unavailable; an empty result means that the container does not exist
CONTAINER="$(docker ps -aq --filter 'name=^/vitamui-mcp-gateway$')"
if [[ -z "$CONTAINER" ]]; then
  echo "vitamui-mcp-gateway is not running"
  exit 0
fi
docker rm -f vitamui-mcp-gateway > /dev/null

echo "vitamui-mcp-gateway is stopped"
