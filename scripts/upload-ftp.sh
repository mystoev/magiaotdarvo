#!/usr/bin/env bash
set -euo pipefail

script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
env_file="$script_dir/../.env"

if [[ ! -r "$env_file" ]]; then
  printf 'Cannot read FTP settings from %s\n' "$env_file" >&2
  exit 1
fi

# The project .env uses shell-compatible KEY=value entries.
set -a
# shellcheck disable=SC1090
source "$env_file"
set +a

host=${FTP_HOST:-}
user=${FTP_USERNAME:-}
password=${FTP_PASSWORD:-}

usage() {
  printf 'Usage: %s LOCAL_FILE [REMOTE_PATH]\n' "${0##*/}" >&2
  printf 'FTP settings are read from the repository .env file.\n' >&2
}

if (($# < 1 || $# > 2)); then
  usage
  exit 2
fi

source_file=$1
if [[ ! -f "$source_file" || ! -r "$source_file" ]]; then
  printf 'Cannot read file: %s\n' "$source_file" >&2
  exit 1
fi

remote_path=${2:-${source_file##*/}}
if [[ -z "$remote_path" || "$remote_path" == */ ]]; then
  printf 'Remote path must name a file.\n' >&2
  exit 2
fi

if [[ -z "$host" || -z "$user" || -z "$password" ]]; then
  printf 'Set FTP_HOST, FTP_USERNAME, and FTP_PASSWORD in %s.\n' "$env_file" >&2
  exit 1
fi

netrc_file=$(mktemp)
trap 'rm -f "$netrc_file"' EXIT
chmod 600 "$netrc_file"

# Escape netrc quoted-string characters before writing the temporary credentials file.
escaped_password=${password//\\/\\\\}
escaped_password=${escaped_password//\"/\\\"}
printf 'machine %s login %s password "%s"\n' "$host" "$user" "$escaped_password" > "$netrc_file"
unset password escaped_password

encoded_path=$(python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe="/"))' "$remote_path")
curl --fail --show-error --ftp-pasv --netrc-file "$netrc_file" \
  --upload-file "$source_file" "ftp://$host/$encoded_path"

printf 'Uploaded %s to ftp://%s/%s\n' "$source_file" "$host" "$remote_path"
