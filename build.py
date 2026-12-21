"""Build a deterministic Stash source with standard Python."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_STORED
import re

root = Path(__file__).resolve().parent
dest = root / "dist"
dest.mkdir(exist_ok=True)
plugin = "stash_custom_links"
manifest = plugin + ".yml"
version = re.search(r"^version: ([0-9.]+)$", (root / manifest).read_text(encoding="utf8"), re.M)[1]
archive = dest / (plugin + ".zip")
with ZipFile(archive, "w") as package:
    for name in (manifest, "links.js", "organizer.js", "organizer.css", "LICENSE"):
        entry = ZipInfo(name, (2026, 12, 17, 0, 0, 0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        package.writestr(entry, (root / name).read_text(encoding="utf8").encode(), ZIP_STORED)
digest = sha256(archive.read_bytes()).hexdigest()
(dest / "index.yml").write_text(f"""- id: {plugin}
  name: Stash Custom Links
  metadata:
    description: Configurable navigation shortcuts for Stash.
  version: "{version}"
  date: "2026-12-21 07:04:00"
  path: {archive.name}
  sha256: {digest}
  requires: []
""", encoding="utf8", newline="\n")
print(version, digest)

