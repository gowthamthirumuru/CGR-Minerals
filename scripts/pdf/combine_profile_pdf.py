"""Combine 7 final 16:9 slide images into the CGR Minerals Company Profile PDF."""

from pathlib import Path
import fitz  # PyMuPDF
from PIL import Image

ROOT_DIR = Path(__file__).resolve().parents[2]
BASE_DIR = ROOT_DIR / "profile-pdf"
PAGES_DIR = BASE_DIR / "pages"
OUT_LOCAL = BASE_DIR / "CGR-Minerals-Company-Profile.pdf"
OUT_PUBLIC = ROOT_DIR / "public" / "CGR-Minerals-Company-Profile.pdf"
OUT_MARGINS = BASE_DIR / "CGR-Minerals-Company-Profile-With-Margins.pdf"

TARGET_W_PT = 1440.0  # 20 inches at 72 pt/in (exact 16:9)
TARGET_H_PT = 810.0   # 11.25 inches at 72 pt/in
MARGIN_TB_PT = 54.0   # 0.75 in clean white margin at top & bottom

EXTS = (".png", ".jpg", ".jpeg", ".webp")

ORDERED_SLIDES = [
    "CGR Minerals_ Sericite in Focus.png",
    "CGR Minerals About Us Overview.png",
    "Our Products_ Sericite Mineral Range.png",
    "Industries We Serve_ Mineral Applications (1).png",
    "Global Reach from India.png",
    "CGR Minerals Supply Chain & Logistics.png",
    "CGR Minerals Contact Directory.png",
]


def find_page_images() -> list[Path]:
    """Locate the 7 ordered 16:9 slide images in profile-pdf/pages."""
    if not PAGES_DIR.exists():
        raise FileNotFoundError(f"Missing folder: {PAGES_DIR}")

    explicit = [PAGES_DIR / name for name in ORDERED_SLIDES]
    if all(p.is_file() for p in explicit):
        return explicit

    found: list[Path] = []
    for idx in range(1, 8):
        matches = sorted(
            p
            for p in PAGES_DIR.iterdir()
            if p.is_file() and p.suffix.lower() in EXTS and p.stem.startswith(f"0{idx}")
        )
        if not matches:
            raise FileNotFoundError(
                f"Missing slide image for page {idx} (expected 0{idx}*.png/jpg in {PAGES_DIR})"
            )
        found.append(matches[0])
    return found


def build_pdf(
    image_paths: list[Path],
    out_paths: list[Path],
    margin_tb_pt: float = 0.0,
) -> None:
    """Assemble ordered slide images into PDF(s) with optional top/bottom white margins."""
    page_h_pt = TARGET_H_PT + (2.0 * margin_tb_pt)
    doc = fitz.open()
    for path in image_paths:
        with Image.open(path) as im:
            w, h = im.size
            ratio = w / h
            if abs(ratio - (16 / 9)) > 0.03:
                print(
                    f"Warning: {path.name} aspect ratio is {ratio:.3f} (expected 1.778 for 16:9)"
                )
            if path.suffix.lower() == ".webp":
                tmp_png = path.with_suffix(".converted.png")
                im.convert("RGB").save(tmp_png, format="PNG")
                img_file = tmp_png
            else:
                img_file = path

        page = doc.new_page(width=TARGET_W_PT, height=page_h_pt)
        if margin_tb_pt > 0:
            page.draw_rect(page.rect, color=None, fill=(1, 1, 1))
        img_rect = fitz.Rect(0, margin_tb_pt, TARGET_W_PT, margin_tb_pt + TARGET_H_PT)
        page.insert_image(img_rect, filename=str(img_file), keep_proportion=False)
        print(f"Added page {len(doc)}: {path.name} ({w}x{h})")

    for out_path in out_paths:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        doc.save(str(out_path), garbage=4, deflate=True)
    doc.close()
    print("\nPDF written:\n" + "\n".join(f"  - {p}" for p in out_paths))


if __name__ == "__main__":
    imgs = find_page_images()
    build_pdf(imgs, [OUT_LOCAL, OUT_PUBLIC], margin_tb_pt=0.0)
    build_pdf(imgs, [OUT_MARGINS], margin_tb_pt=MARGIN_TB_PT)
