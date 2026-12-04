#!/usr/bin/env python3
"""手工打包 Godot PCK (格式 V2)，供 export template 在没有编辑器导出的情况下加载运行。
用法: python3 tools/pack_pck.py <项目目录> <输出.pck>
只打包运行时需要的文本/脚本/扩展文件；贴图等需导入的资源不在本游戏运行路径上。
"""
import hashlib
import os
import re
import struct
import sys

MAGIC = 0x43504447
INCLUDE_EXT = {".gd", ".tscn", ".tres", ".godot", ".gdextension", ".so", ".cfg", ".svg", ".md"}
SKIP_DIRS = {".godot", "build", "godot-cpp", ".git", "__pycache__"}


def collect(root):
    files = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in sorted(filenames):
            ext = os.path.splitext(fn)[1].lower()
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            if "/bin/" in rel and ext == ".gdextension":
                continue # bin 内的同名文件是构建副产物，避免扩展重复注册
            if ext in INCLUDE_EXT or fn in ("project.godot",):
                files.append((rel, full))
    return files


def global_class_cache(root, files):
    """生成 .godot/global_script_class_cache.cfg（编辑器导入时本来会生成它）。"""
    entries = []
    for rel, full in files:
        if not rel.endswith(".gd"):
            continue
        text = open(full, encoding="utf-8", errors="ignore").read()
        m_cls = re.search(r"^class_name\s+(\w+)", text, re.M)
        if not m_cls:
            continue
        m_ext = re.search(r"^extends\s+([\w\.]+)", text, re.M)
        base = m_ext.group(1) if m_ext else "RefCounted"
        entries.append((m_cls.group(1), base, "res://" + rel))
    if not entries:
        return None
    parts = ["list=["]
    for i, (cls, base, path) in enumerate(entries):
        parts.append("{\n\"base\": &\"%s\",\n\"class\": &\"%s\",\n\"icon\": \"\",\n\"is_abstract\": false,\n\"is_tool\": false,\n\"language\": &\"GDScript\",\n\"path\": \"%s\"\n}%s" % (base, cls, path, "," if i < len(entries) - 1 else ""))
    parts.append("]")
    return "\n".join(parts).encode("utf-8")


def main():
    root = os.path.abspath(sys.argv[1])
    out = sys.argv[2]
    files = collect(root)
    cache = global_class_cache(root, files)
    if cache:
        files.append((".godot/global_script_class_cache.cfg", None))
    exts = [rel for rel, _ in files if rel.endswith(".gdextension")]
    if exts:
        blobs_ext = "\n".join("res://" + e for e in exts) + "\n"
        files.append((".godot/extension_list.cfg", None))
        # 借用 cache 变量通道写入第二份生成内容
        globals()["_EXT_LIST"] = blobs_ext.encode("utf-8")
    # 目录大小先算
    dir_size = 4
    blobs = {}
    for rel, full in files:
        if full is None and rel.endswith("extension_list.cfg"):
            data = globals().get("_EXT_LIST", b"")
        else:
            data = cache if full is None else open(full, "rb").read()
        blobs[rel] = data
        dir_size += 4 + len(rel.encode("utf-8")) + 8 + 8 + 16 + 4
    header_size = 4 + 4 + 4 + 4 + 4 + 4 + 8 + 16 * 4
    file_base = header_size + dir_size

    with open(out, "wb") as f:
        f.write(struct.pack("<IIIIIIQ", MAGIC, 2, 4, 7, 0, 2, file_base))
        f.write(b"\0" * (16 * 4))
        assert f.tell() == header_size
        ofs = 0
        entries = []
        for rel, _ in files:
            data = blobs[rel]
            entries.append((rel, ofs, data))
            ofs += len(data)
        f.write(struct.pack("<I", len(entries)))
        for rel, o, data in entries:
            pb = rel.encode("utf-8")
            f.write(struct.pack("<I", len(pb)))
            f.write(pb)
            f.write(struct.pack("<QQ", o, len(data)))
            f.write(hashlib.md5(data).digest())
            f.write(struct.pack("<I", 0))
        assert f.tell() == file_base, (f.tell(), file_base)
        for rel, o, data in entries:
            f.write(data)
    print(f"packed {len(entries)} files -> {out} ({os.path.getsize(out)} bytes)")


if __name__ == "__main__":
    main()
