# Zen Garden Dispensary Menu Board Template

A premium, calming video template for dispensary menu boards featuring zen garden aesthetics with flowing water elements and botanical frames.

## 🎨 Features

- **Zen Garden Theme:** Serene aesthetic with raked sand, stones, and bamboo
- **Flowing Water Effects:** Animated water overlays and ripple animations
- **Botanical Frames:** Lush greenery framing the edges
- **Dynamic Layout:** Supports 1-25+ products with responsive sizing
- **Smooth Animations:** GSAP-powered floating and flowing effects
- **Premium Design:** Luxury spa meets modern dispensary

## 📁 Project Structure

```
/
├── index.html              - Main template file
├── style.css               - All styling (zen color palette)
├── animation.js            - GSAP animations
├── template-config.json    - Template metadata
├── .plan.md               - Implementation plan
└── assets/
    ├── background.jpg      - Zen garden background (needs generation)
    ├── water-overlay.png   - Water flow texture (needs generation)
    ├── greenery-top.png    - Top botanical frame (needs generation)
    ├── greenery-left.png   - Left botanical frame (needs generation)
    ├── greenery-right.png  - Right botanical frame (needs generation)
    ├── light-particles.png - Ambient light effect (needs generation)
    ├── ripple.svg          - Water ripple circles ✅
    ├── zen-circle.svg      - Enso zen circle ✅
    └── ASSETS_README.md    - Asset generation instructions
```

## 🎬 Animation Sequence

### Phase 1: Scene Setup (0-2s)
- Background gentle zoom
- Water overlay flowing motion
- Light particles fade in
- Greenery gentle sway

### Phase 2: Product Entry (2-8s)
- Products slide in from left (staggered)
- Float in with water-like ease
- Smooth opacity and scale transitions

### Phase 3: Floating State (8-14s)
- Continuous subtle bob motion (floating on water)
- Gentle rotation (±1°)
- Scale pulse (breathing effect)
- Water ripples animate periodically

### Phase 4: Seamless Loop (14-15s)
- Smooth transition back to start

## 🎨 Color Palette

- **Sage Green:** #8B9D83, #A8B89F
- **Warm Beige:** #E8DCC4, #D4C4A8
- **Soft Gold:** #C9A961, #B8995C
- **Soft White:** #F5F3ED
- **Gray:** #4A5246

## 📐 Dynamic Layout

Template automatically adjusts based on product count:

- **1-3 products:** Large cards (400x500px)
- **4-6 products:** Medium cards (350x450px)
- **7-12 products:** Standard cards (300x400px)
- **13-20 products:** Compact cards (250x350px)
- **20+ products:** Dense cards (220x320px)

## 📦 Required Data Format

Template expects `products.json` (injected by n8n):

```json
{
  "products": [
    {
      "name": "Product Name",
      "price": "$19.99",
      "thc": "22%",
      "cbd": "1%",
      "category": "Indica",
      "image_url": "https://example.com/image.jpg"
    }
  ]
}
```

## 🚀 Setup Instructions

### 1. Generate Image Assets

See `assets/ASSETS_README.md` for detailed generation prompts. Generate these images:
- background.jpg
- water-overlay.png
- greenery-top.png
- greenery-left.png
- greenery-right.png
- light-particles.png

### 2. Add Products Data

Ensure `products.json` is provided with product data in the correct format.

### 3. Open Template

Open `index.html` in a browser or render via n8n workflow.

## 🛠️ Technologies

- **GSAP 3.12.5** - Animation library
- **DrawSVGPlugin** - SVG stroke animations
- **Vanilla JavaScript** - No frameworks
- **Modern CSS** - Variables, flexbox, backdrop-filter

## 📝 Template Configuration

See `template-config.json` for full metadata including:
- Canvas dimensions (1920x1080)
- Animation settings
- Asset references
- Product capabilities

## ⚠️ Notes

- Template is **non-interactive** (time-based animations only)
- Designed for **video rendering** via headless browser
- Supports **dynamic product count** (1-25+)
- Assets with transparency use **PNG format**
- Background uses **JPG format**

## 📄 License

Created for dispensary menu board video generation.
