#!/usr/bin/env bash
set -euo pipefail

script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
repo_dir=$(cd -- "$script_dir/.." && pwd)
env_file="$repo_dir/.env"
dist_dir="$repo_dir/dist"

if [[ ! -d "$dist_dir" ]]; then
  printf 'Build directory not found: %s\n' "$dist_dir" >&2
  exit 1
fi

# Locally, load shell-compatible settings from .env. CI can provide them as
# environment variables without creating a credentials file in the checkout.
if [[ -r "$env_file" ]]; then
  supplied_ftp_host=${FTP_HOST:-}
  supplied_ftp_username=${FTP_USERNAME:-}
  supplied_ftp_password=${FTP_PASSWORD:-}
  set -a
  # shellcheck disable=SC1090
  source "$env_file"
  set +a
  FTP_HOST=${supplied_ftp_host:-${FTP_HOST:-}}
  FTP_USERNAME=${supplied_ftp_username:-${FTP_USERNAME:-}}
  FTP_PASSWORD=${supplied_ftp_password:-${FTP_PASSWORD:-}}
  unset supplied_ftp_host supplied_ftp_username supplied_ftp_password
fi

export FTP_HOST=${FTP_HOST:-}
export FTP_USERNAME=${FTP_USERNAME:-}
export FTP_PASSWORD=${FTP_PASSWORD:-}
missing_settings=()
[[ -n "$FTP_HOST" ]] || missing_settings+=(FTP_HOST)
[[ -n "$FTP_USERNAME" ]] || missing_settings+=(FTP_USERNAME)
[[ -n "$FTP_PASSWORD" ]] || missing_settings+=(FTP_PASSWORD)
if ((${#missing_settings[@]})); then
  printf 'Missing FTP setting(s): %s. Set them in %s or the environment.\n' \
    "${missing_settings[*]}" "$env_file" >&2
  exit 1
fi

python3 - "$dist_dir" <<'PY'
import ftplib
import os
import sys

host = os.environ["FTP_HOST"]
username = os.environ["FTP_USERNAME"]
password = os.environ["FTP_PASSWORD"]
local_root = sys.argv[1]
remote_root = "/public_html"

ftp = ftplib.FTP(host, timeout=60)
try:
    ftp.login(username, password)
    ftp.cwd("/")
    for component in remote_root.strip("/").split("/"):
        try:
            ftp.cwd(component)
        except ftplib.error_perm:
            ftp.mkd(component)
            ftp.cwd(component)

    uploaded = 0
    for current_dir, directories, filenames in os.walk(local_root):
        directories[:] = sorted(directory for directory in directories if directory != "images")
        filenames.sort()
        relative_dir = os.path.relpath(current_dir, local_root)
        if relative_dir != ".":
            for component in relative_dir.split(os.sep):
                try:
                    ftp.cwd(component)
                except ftplib.error_perm:
                    ftp.mkd(component)
                    ftp.cwd(component)

        for filename in filenames:
            if filename == ".env":
                continue
            local_path = os.path.join(current_dir, filename)
            if not os.path.isfile(local_path):
                continue
            remote_name = filename
            if any(char in remote_name for char in "\r\n"):
                raise ValueError(f"Unsupported filename: {local_path}")

            with open(local_path, "rb") as local_file:
                ftp.storbinary(f"STOR {remote_name}", local_file)
            uploaded += 1
            print(f"Uploaded {os.path.relpath(local_path, local_root)}")

        if relative_dir != ".":
            for _ in relative_dir.split(os.sep):
                ftp.cwd("..")

    print(f"Done: uploaded {uploaded} files to {host}{remote_root}/")
finally:
    try:
        ftp.quit()
    except Exception:
        ftp.close()
PY
