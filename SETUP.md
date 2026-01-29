# Setup and Asset Generation Guide

## Quick Start

This template is **production-ready** but requires image assets to be generated.

## Step 1: Generate Image Assets

The image generation tool was timing out during automated generation. You have two options:

### Option A: Use Image Generation Tool Manually

Run these commands with the image generation tool:

```javascript
// 1. Background
generate_image({
  "width": "1920",
  "height": "1080",
  "remove_background": "false",
  "prompt": "Zen garden with raked sand, smooth stones, bamboo, natural lighting, sage green and beige tones, peaceful overhead view, professional photography",
  "image_name": "background"
})

// 2. Water Overlay
generate_image({
  "width": "1920",
  "height": "1080",
  "remove_background": "true",
  "prompt": "Flowing clear water surface texture, gentle ripples, subtle water movement, transparent overlay",
  "image_name": "water-overlay"
})

// 3. Top Greenery
generate_image({
  "width": "1920",
  "height": "400",
  "remove_background": "true",
  "prompt": "Lush tropical fern leaves and bamboo hanging from top, sage green foliage, transparent background",
  "image_name": "greenery-top"
})

// 4. Left Greenery
generate_image({
  "width": "300",
  "height": "1080",
  "remove_background": "true",
  "prompt": "Vertical botanical arrangement of fern fronds, left side border, sage green tones, transparent background",
  "image_name": "greenery-left"
})

// 5. Right Greenery
generate_image({
  "width": "300",
  "height": "1080",
  "remove_background": "true",
  "prompt": "Vertical botanical arrangement of fern fronds, right side border, sage green tones, transparent background",
  "image_name": "greenery-right"
})

// 6. Light Particles
generate_image({
  "width": "1920",
  "height": "1080",
  "remove_background": "true",
  "prompt": "Soft golden light particles, bokeh effect, warm glow, transparent background",
  "image_name": "light-particles"
})
```

Save the returned S3 URLs and download them to the `assets/` folder with the correct names.

### Option B: Use Alternative Image Sources

Find or create similar images:
- **Background:** Zen garden photography (1920x1080)
- **Water overlay:** Water texture with transparency
- **Greenery frames:** Tropical leaf PNGs with transparency
- **Light particles:** Bokeh light effect PNG

## Step 2: Add Products Data

Rename `products.json.example` to `products.json` or provide your own:

```bash
cp products.json.example products.json
```

Edit with your actual product data.

## Step 3: Test Template

Open `index.html` in a modern browser:

```bash
# Using Python's HTTP server
python3 -m http.server 8000

# Then open: http://localhost:8000
```

Or use any local development server.

## Step 4: Render Video (n8n)

The template is designed for n8n video rendering workflow:

1. n8n injects `products.json` dynamically
2. Headless browser renders the page
3. GSAP animations execute (15s loop)
4. Video captured and saved

## File Checklist

- [x] index.html
- [x] style.css
- [x] animation.js
- [x] template-config.json
- [x] assets/ripple.svg
- [x] assets/zen-circle.svg
- [ ] assets/background.jpg (NEEDS GENERATION)
- [ ] assets/water-overlay.png (NEEDS GENERATION)
- [ ] assets/greenery-top.png (NEEDS GENERATION)
- [ ] assets/greenery-left.png (NEEDS GENERATION)
- [ ] assets/greenery-right.png (NEEDS GENERATION)
- [ ] assets/light-particles.png (NEEDS GENERATION)
- [ ] products.json (provided by n8n or from example)

## Troubleshooting

**Products not showing?**
- Check that `products.json` exists and is valid JSON
- Check browser console for errors

**Animations not working?**
- Verify GSAP CDN is accessible
- Check for JavaScript errors in console

**Images not loading?**
- Verify all image files exist in `assets/` folder
- Check file names match exactly (case-sensitive)

## Next Steps

Once assets are generated:
1. Test with various product counts (1-25+)
2. Verify animations are smooth
3. Check layout responsiveness
4. Integrate into n8n workflow
