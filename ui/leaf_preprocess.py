import cv2
import numpy as np


def trim_leaf_background(img_rgb: np.ndarray) -> np.ndarray:
    """Safely crop outer background margins around leaf/lesion regions using OpenCV.

    Preserves yellow/brown/necrotic disease spots while skipping crops when detection
    is unreliable (<12% frame) or the leaf already fills the frame (>92% frame).
    """
    h, w = img_rgb.shape[:2]
    if h < 32 or w < 32:
        return img_rgb

    scale = min(1.0, 320.0 / max(h, w))
    sw = max(16, int(round(w * scale)))
    sh = max(16, int(round(h * scale)))
    small = cv2.resize(img_rgb, (sw, sh), interpolation=cv2.INTER_AREA)

    lab = cv2.cvtColor(small, cv2.COLOR_RGB2LAB)
    hsv = cv2.cvtColor(small, cv2.COLOR_RGB2HSV)
    _, a_ch, b_ch = cv2.split(lab)
    _, s_ch, v_ch = cv2.split(hsv)

    # Green foliage + saturated yellow/brown leaf lesions (rejects neutral gray/white and pale wood)
    green_mask = (a_ch < 123) & (s_ch > 22) & (v_ch > 20)
    lesion_mask = (b_ch > 138) & (a_ch < 136) & (s_ch > 42) & (v_ch > 25)
    fg = ((green_mask | lesion_mask).astype(np.uint8)) * 255

    k_open = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    k_close = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, k_open)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, k_close)

    contours, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return img_rgb

    min_area = 0.03 * sh * sw
    kept = [c for c in contours if cv2.contourArea(c) >= min_area]
    if not kept:
        kept = [max(contours, key=cv2.contourArea)]

    xs, ys, x2s, y2s = [], [], [], []
    for c in kept:
        x, y, cw, ch = cv2.boundingRect(c)
        xs.append(x)
        ys.append(y)
        x2s.append(x + cw)
        y2s.append(y + ch)

    x1, y1, x2, y2 = min(xs), min(ys), max(x2s), max(y2s)
    box_area_ratio = ((x2 - x1) * (y2 - y1)) / float(sh * sw)
    if box_area_ratio < 0.12 or box_area_ratio > 0.92:
        return img_rgb

    pad_x = int((x2 - x1) * 0.08)
    pad_y = int((y2 - y1) * 0.08)
    ox1 = max(0, int((x1 - pad_x) / scale))
    oy1 = max(0, int((y1 - pad_y) / scale))
    ox2 = min(w, int((x2 + pad_x) / scale))
    oy2 = min(h, int((y2 + pad_y) / scale))

    if (ox2 - ox1) < 32 or (oy2 - oy1) < 32:
        return img_rgb
    return img_rgb[oy1:oy2, ox1:ox2]
