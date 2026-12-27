#!/usr/bin/env python3
"""Check and package the version in VERSION, using Python 3.9+ and Node 18+."""
from hashlib import sha256
from pathlib import Path
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT
PROJECT_NAME = "OB-PPT-Creator"
NAME = PROJECT_NAME.lower()
SOURCE = PROJECT / NAME
FILES = ("SKILL.md", "agents/openai.yaml", "assets/gallery.html",
         "assets/icon.svg", "references/guide.md", "scripts/figures.cjs")


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def checked_files():
    require(SOURCE.is_dir() and not PROJECT.is_symlink() and not SOURCE.is_symlink(),
            "Missing or linked skill folder")
    paths = list(SOURCE.rglob("*"))
    require(all(not p.is_symlink() and (p.is_file() or p.is_dir()) for p in paths),
            "Linked or special files cannot be distributed")
    found = {p.relative_to(SOURCE).as_posix() for p in paths if p.is_file()}
    require(found == set(FILES), f"Review changed file list: {sorted(found ^ set(FILES))}")
    files = {name: (SOURCE / name).read_bytes() for name in FILES}
    require(all(files.values()), "Empty skill file")
    header = files["SKILL.md"].decode().splitlines()
    require(header[:1] == ["---"] and "---" in header[1:], "Missing skill header")
    meta = header[1:header.index("---", 1)]
    require(f"name: {NAME}" in meta and any(re.match(r"^description:\s+\S", s) for s in meta),
            "Check the skill name and description")
    ui = files["agents/openai.yaml"].decode()
    require(f"display_name: {PROJECT_NAME}" in ui and f"${NAME}" in ui,
            "Check the display name and skill identifier")
    ET.fromstring(files["assets/icon.svg"])
    return files


def check_gallery():
    def run(*args):
        return subprocess.check_output(["node", SOURCE / "scripts/figures.cjs", *args],
                                       encoding="utf-8", timeout=30)

    icons = re.findall(r"^图标[ \t]+(.+)$", run("list"), re.M)
    require(len(icons) == len(set(icons)) == 32, "Expected 32 unique icons")
    with tempfile.TemporaryDirectory() as tmp:
        labels, svg = Path(tmp) / "labels.json", Path(tmp) / "test.svg"
        labels.write_text(run("fields", "研究流程"), encoding="utf-8")
        for size, height in [("宽版", 1400), ("窄版", 1120)]:
            run("make", "研究流程", size, labels, svg, "B")
            image = ET.parse(svg).getroot()
            colors = {item.get("fill") for item in image.iter()}
            require(image.get("viewBox") == f"0 0 3080 {height}" and
                    {"#8B0012", "#234A73"} <= colors, f"Check dimensions or palette: {size}")


def main():
    version = (PROJECT / "VERSION").read_text(encoding="ascii").strip()
    require(re.fullmatch(r"v(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}", version),
            "Use a version such as v1.0.0")
    notes = PROJECT / "releases" / f"{version}.md"
    require(notes.is_file() and not notes.is_symlink() and notes.read_text(encoding="utf-8").strip(),
            "Missing release notes")
    files = checked_files()
    hashes = "".join(f"{sha256(data).hexdigest()}  {name}\n" for name, data in files.items())
    recorded = notes.with_suffix(".sha256")
    require(recorded.is_file() and not recorded.is_symlink() and recorded.read_text(encoding="ascii") == hashes,
            "Files differ from the saved skill snapshot")
    check_gallery()
    target = ROOT / "dist" / f"{PROJECT_NAME}-{version}.zip"
    target.parent.mkdir(exist_ok=True)
    with ZipFile(target, "w") as archive:
        for name, data in files.items():
            entry = ZipInfo(f"{NAME}/{name}", date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(target) as archive:
        require(all(archive.read(f"{NAME}/{n}") == data for n, data in files.items()),
                "Archive contents differ from source")
    digest = sha256(target.read_bytes()).hexdigest()
    checksum = f"{digest}  {target.name}\n"
    target.with_suffix(".zip.sha256").write_bytes(checksum.encode("ascii"))
    print(checksum, end="")


if __name__ == "__main__":
    main()
