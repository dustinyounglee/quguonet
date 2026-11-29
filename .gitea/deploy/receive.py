#!/usr/bin/python3
"""Receive the static website over a forced SSH command on the publishing host."""

import fcntl
import hashlib
import os
from pathlib import Path
import re
import shutil
import sys
import tarfile
import tempfile


RELEASE = re.compile(r"([1-9][0-9]*)-([0-9a-f]{40})")


def publish(root, run_id, revision, digest, stream):
    root = root.resolve(strict=True)
    release = root / f"{run_id}-{revision}"
    current = root / "current"
    with (root / ".publish.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        previous = current.resolve(strict=True)
        active = RELEASE.fullmatch(previous.name)
        if active and int(active[1]) > int(run_id):
            raise ValueError("A newer workflow run is already live")

        with tempfile.TemporaryDirectory(dir=root) as scratch:
            staging = Path(scratch) / "release"
            dist = staging / "dist"
            dist.mkdir(parents=True)
            bundle = Path(scratch) / "site.tgz"
            with bundle.open("wb") as output:
                shutil.copyfileobj(stream, output)
            with bundle.open("rb") as upload:
                if hashlib.file_digest(upload, "sha256").hexdigest() != digest:
                    raise ValueError("Incomplete or corrupt website archive")
            with tarfile.open(bundle, mode="r:gz") as archive:
                for member in archive:
                    path = Path(member.name)
                    if path.is_absolute() or ".." in path.parts:
                        raise ValueError("Invalid archive path")
                    dest = dist / path
                    if member.isdir():
                        dest.mkdir(parents=True, exist_ok=True)
                    elif member.isfile():
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        with dest.open("xb") as output:
                            shutil.copyfileobj(archive.extractfile(member), output)
                    else:
                        raise ValueError("Only files and directories can be published")

            for name in ("index.html", "llms.txt", "sitemap-0.xml"):
                if not (dist / name).stat().st_size:
                    raise ValueError(f"Empty build output: {name}")
            if previous == release:
                print(f"Already published {revision}")
                return
            if release.exists():
                # An earlier attempt finished staging but stopped before activation.
                shutil.rmtree(release)
            staging.rename(release)
            next_link = Path(scratch) / "current"
            next_link.symlink_to(release.name)
            next_link.replace(current)

        for candidate in root.iterdir():
            if RELEASE.fullmatch(candidate.name) and candidate not in (release, previous):
                shutil.rmtree(candidate)
        print(f"Published {revision}; previous release: {previous.name}")


if __name__ == "__main__":
    command = re.fullmatch(r"publish ([1-9][0-9]*) ([0-9a-f]{40}) ([0-9a-f]{64})", os.environ.get("SSH_ORIGINAL_COMMAND", ""))
    if command is None:
        sys.exit("Expected a website release")
    os.umask(0o022)
    publish(Path("/www/wwwroot/git/quguonet/actions"), *command.groups(), sys.stdin.buffer)
