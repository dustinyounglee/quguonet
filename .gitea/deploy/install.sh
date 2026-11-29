#!/bin/sh
# One-time host setup. Supply the website publishing PUBLIC key as the only argument.
set -eu
account=quguonet-publish
account_home=/var/lib/quguonet-publish
live=/www/wwwroot/quguonet
versions=/www/wwwroot/git/quguonet
releases=$versions/actions
receiver=/usr/local/libexec/quguonet-publish
test "$(id -u)" -eq 0
test "$#" -eq 1
ssh-keygen -lf "$1" >/dev/null
read -r key_type public_key _ < "$1"
test "$key_type" = ssh-ed25519
test -L "$live"
previous=$(readlink -f "$live")
case "$previous" in "$versions"/*) ;; *) exit 1 ;; esac
test -s "$previous/dist/index.html"

if ! id "$account" >/dev/null 2>&1; then
  useradd --system --user-group --no-create-home --home-dir "$account_home" --shell /bin/sh "$account"
fi
test "$(getent passwd "$account" | cut -d: -f6)" = "$account_home"
install -d -m 0755 /usr/local/libexec
install -m 0755 "$(dirname "$0")/receive.py" "$receiver"
install -d -o root -g root -m 0755 "$account_home" "$account_home/.ssh"
auth_file=$(mktemp "$account_home/.ssh/authorized_keys.XXXXXX")
trap 'rm -f -- "$auth_file"' EXIT
printf 'restrict,command="%s" %s %s\n' "$receiver" "$key_type" "$public_key" > "$auth_file"
chmod 0644 "$auth_file"
mv -fT "$auth_file" "$account_home/.ssh/authorized_keys"

install -d -o "$account" -g "$account" -m 0755 "$releases"
if ! test -L "$releases/current"; then
  ln -s "$previous" "$releases/current"
fi
if test "$(readlink "$live")" != "$releases/current"; then
  test "$(readlink -f "$releases/current")" = "$previous"
  work=$(mktemp -d "$(dirname "$live")/.quguonet-cutover.XXXXXX")
  trap 'rm -rf -- "$work"' EXIT
  ln -s "$releases/current" "$work/next"
  mv -fT "$work/next" "$live"
fi
printf 'Website now points to %s\n' "$(readlink -f "$live")"
