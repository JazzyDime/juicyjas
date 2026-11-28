# Asset Placement Guide

This project is built purely in vanilla HTML, CSS, and JavaScript with zero external dependencies, zero blur/glassmorphism effects, and clean, lightweight styling.

## File Structure

```text
009 - Juicyjas (Personal Website)/
├── index.html           # Main markup (exactly 3 video cards, no duplicated HTML)
├── css/
│   └── style.css        # Clean vanilla CSS
├── js/
│   └── main.js          # Infinite 3-card sliding carousel + touch swipe
└── assets/
    ├── videos/          # Place your 3 video files here (e.g. clip1.mp4, clip2.mp4, clip3.mp4)
    ├── images/          # Profile images / fallbacks
    └── icons/           # Drop your SVG/PNG icons here
```

---

## 1. Top Autoplay Video Cards (`index.html`)

The carousel contains **exactly 3 video cards** in the DOM. The infinite loop is handled seamlessly via vanilla CSS and JS transforms without duplicating HTML or re-buffering videos.

Inside `<div class="carousel-stage" id="carouselStage">` in `index.html`, replace each `.video-placeholder` with your `<video>` element:

```html
<!-- Card 0 -->
<div class="gallery-card" data-index="0">
  <div class="video-slot">
    <video src="assets/videos/clip1.mp4" autoplay muted loop playsinline preload="auto"></video>
  </div>
</div>

<!-- Card 1 -->
<div class="gallery-card" data-index="1">
  <div class="video-slot">
    <video src="assets/videos/clip2.mp4" autoplay muted loop playsinline preload="auto"></video>
  </div>
</div>

<!-- Card 2 -->
<div class="gallery-card" data-index="2">
  <div class="video-slot">
    <video src="assets/videos/clip3.mp4" autoplay muted loop playsinline preload="auto"></video>
  </div>
</div>
```

### Video Specifications for Best Results:
- **Format:** `.mp4` (H.264 codec for universal mobile Safari & Chrome support).
- **Aspect Ratio:** Portrait (9:16 or 3:4 recommended).
- **Crucial Attributes:** `autoplay muted loop playsinline preload="auto"`
  - `muted` and `playsinline` are strictly required by iOS Safari and in-app browsers (Instagram, TikTok) to allow silent autoplay.
- **File Size:** Keep clips short (3–6 seconds loops) and compressed (under 2–4 MB each) for instant sub-second loading on mobile cellular networks.

---

## 2. Exclusive Content Button Icon
Find `.btn-icon-slot` inside `.btn-featured` in `index.html` and paste your SVG or `<img>`:
```html
<span class="btn-icon-slot">
  <img src="assets/icons/exclusive.svg" alt="">
</span>
```

---

## 3. Social Media Links & Icons
Update the `href="#"` attribute on each `.social-link-card` to the creator's real profile URL, and insert the platform icon into each respective `.social-icon-slot`:
- `.snapchat-slot`
- `.tiktok-slot`
- `.instagram-slot`
- `.twitter-slot`
