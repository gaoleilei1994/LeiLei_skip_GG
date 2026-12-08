from pathlib import Path
import re

src = Path(r"e:\工作资料\21 玩的开心\_gkd_ref\Lin-arm\dist\gkd.json5")
dst_dir = Path(r"e:\工作资料\21 玩的开心\LeiLei_skip_GG\dist")
dst_dir.mkdir(parents=True, exist_ok=True)

text = src.read_text(encoding="utf-8")


def sub_first(pattern: str, repl: str, s: str) -> str:
    return re.sub(pattern, repl, s, count=1)


text2 = text
text2 = sub_first(r"(?<![A-Za-z0-9_])id\s*:\s*\d+", "id:19941208", text2)
text2 = sub_first(r"name\s*:\s*'[^']*'", "name:'磊磊跳过GG'", text2)
text2 = sub_first(r"version\s*:\s*\d+", "version:1", text2)
text2 = sub_first(r"author\s*:\s*'[^']*'", "author:'gaoleilei1994'", text2)

for name in ["开屏广告-全局", "更新提示-全局", "青少年模式-全局"]:
    print(name, "OK" if name in text2 else "MISSING")

apps = len(re.findall(r"id:'[a-zA-Z0-9_.]+',\s*name:", text2))
print("approx_apps", apps)
print("size", len(text2))

out = dst_dir / "gkd.json5"
out.write_text(text2, encoding="utf-8")
(dst_dir / "gkd.version.json5").write_text("{id:19941208,version:1}\n", encoding="utf-8")
(dst_dir / "CHANGELOG.md").write_text(
    "# v1\n\n- 初始化：全局开屏/更新/青少年 + 同步主流应用规则\n",
    encoding="utf-8",
)
print("wrote", out)
print(text2[:240])
