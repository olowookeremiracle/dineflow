#!/usr/bin/env bash
# Fetch a single Unsplash photo URL to disk.
# Usage: unsplash-fetch.sh <src> <dest>
set -e
exec curl.exe -s -L --max-time 20 --retry 3 --retry-delay 2 "$1" -o "$2"
