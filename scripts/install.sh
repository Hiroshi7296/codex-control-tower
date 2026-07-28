#!/usr/bin/env sh
set -eu

usage() {
  printf '%s\n' "Usage: $0 --skills-root <directory> [--force]"
  printf '%s\n' "Installs skills/codex-control-tower and installs skills/handoff only when handoff is absent."
}

skills_root=''
force=0

while [ "$#" -gt 0 ]; do
  case "$1" in
    --skills-root)
      [ "$#" -ge 2 ] || { usage >&2; exit 2; }
      skills_root=$2
      shift 2
      ;;
    --force)
      force=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      usage >&2
      exit 2
      ;;
  esac
done

[ -n "$skills_root" ] || { usage >&2; exit 2; }
case "$skills_root" in
  /|.)
    printf '%s\n' "Refusing an unsafe skills root: $skills_root" >&2
    exit 2
    ;;
esac

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
source_dir=$(CDPATH= cd -- "$script_dir/.." && pwd)
target_dir="$skills_root/codex-control-tower"
handoff_dir="$skills_root/handoff"

if [ -e "$target_dir" ] && [ "$force" -ne 1 ]; then
  printf '%s\n' "Refusing to overwrite $target_dir. Re-run with --force after reviewing the existing installation." >&2
  exit 1
fi

mkdir -p "$skills_root"
if [ -e "$target_dir" ]; then
  rm -rf "$target_dir"
fi

mkdir -p "$target_dir"
cp "$source_dir/skills/codex-control-tower/SKILL.md" "$target_dir/SKILL.md"
cp -R "$source_dir/skills/codex-control-tower/references" "$target_dir/references"
if [ -d "$source_dir/skills/codex-control-tower/assets" ]; then
  cp -R "$source_dir/skills/codex-control-tower/assets" "$target_dir/assets"
fi

if [ -e "$handoff_dir/SKILL.md" ]; then
  printf '%s\n' "Preserved existing handoff at $handoff_dir"
else
  mkdir -p "$handoff_dir"
  cp "$source_dir/skills/handoff/SKILL.md" "$handoff_dir/SKILL.md"
  printf '%s\n' "Installed bundled handoff at $handoff_dir"
fi

printf '%s\n' "Installed codex-control-tower at $target_dir"
