/**
 * ZEN GARDEN DISPENSARY MENU - ANIMATION SCRIPT
 * 
 * Loads products dynamically and creates calming zen-inspired animations
 * using GSAP 3.12 with floating water effects and botanical elements.
 */

// Register GSAP plugins
gsap.registerPlugin(DrawSVGPlugin);

// Layout configuration based on product count
function calculateLayout(productCount) {
  if (productCount <= 3) {
    return { rows: 1, cols: productCount, sizeClass: 'size-large' };
  } else if (productCount <= 6) {
    return { rows: 2, cols: 3, sizeClass: 'size-medium' };
  } else if (productCount <= 12) {
    return { rows: 3, cols: 4, sizeClass: 'size-standard' };
  } else if (productCount <= 20) {
    return { rows: 4, cols: 5, sizeClass: 'size-compact' };
  } else {
    return { rows: 5, cols: Math.ceil(productCount / 5), sizeClass: 'size-dense' };
  }
}

// Generate product card HTML
function createProductCard(product, sizeClass) {
  const card = document.createElement('div');
  card.className = `product-card ${sizeClass}`;
  
  const imageUrl = product.image_url || 'https://via.placeholder.com/300x300?text=Product';
  const thc = product.thc || 'N/A';
  const cbd = product.cbd || 'N/A';
  const category = product.category || 'Product';
  const price = product.price || '$0.00';
  const name = product.name || 'Product Name';
  
  card.innerHTML = `
    <div class="product-image-container">
      <img src="${imageUrl}" alt="${name}" class="product-image">
    </div>
    <div class="product-category">${category}</div>
    <div class="product-name">${name}</div>
    <div class="product-details">
      <span class="product-thc">THC: ${thc}</span>
      <span class="product-cbd">CBD: ${cbd}</span>
    </div>
    <div class="product-price">${price}</div>
  `;
  
  return card;
}

// Load products and initialize animations
async function initializeTemplate() {
  try {
    // Load products from products.json
    const response = await fetch('products.json');
    const data = await response.json();
    const products = data.products || [];
    
    if (products.length === 0) {
      console.warn('No products found in products.json');
      return;
    }
    
    // Calculate layout
    const layout = calculateLayout(products.length);
    const container = document.getElementById('productsContainer');
    
    // Generate product cards
    products.forEach(product => {
      const card = createProductCard(product, layout.sizeClass);
      container.appendChild(card);
    });
    
    // Start animations after DOM is ready
    setTimeout(() => {
      startAnimations();
    }, 100);
    
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

// Main animation timeline
function startAnimations() {
  const mainTimeline = gsap.timeline({ repeat: -1 });
  
  // ============================================
  // PHASE 1: SCENE SETUP (0-2s)
  // ============================================
  
  // Background subtle zoom
  mainTimeline.fromTo('.background-image',
    { scale: 1.05 },
    { scale: 1, duration: 2, ease: 'power1.inOut' },
    0
  );
  
  // Water overlay flow (continuous throughout)
  gsap.to('.water-overlay', {
    x: -50,
    duration: 20,
    ease: 'linear',
    repeat: -1
  });
  
  // Light particles fade in and float
  mainTimeline.fromTo('.light-particles',
    { opacity: 0, y: 20 },
    { opacity: 0.4, y: 0, duration: 2, ease: 'power1.out' },
    0
  );
  
  // Continuous light particle drift
  gsap.to('.light-particles', {
    x: 30,
    y: -20,
    duration: 25,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });
  
  // Zen circle subtle rotation
  gsap.to('.zen-circle', {
    rotation: 360,
    duration: 60,
    ease: 'linear',
    repeat: -1
  });
  
  // Greenery gentle sway
  gsap.to('.greenery-top', {
    x: '+=5',
    rotation: 0.5,
    duration: 4,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });
  
  gsap.to('.greenery-left', {
    x: '+=3',
    rotation: 0.3,
    duration: 5,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });
  
  gsap.to('.greenery-right', {
    x: '-=3',
    rotation: -0.3,
    duration: 5.5,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });
  
  // ============================================
  // PHASE 2: PRODUCT ENTRY (2-8s)
  // ============================================
  
  const productCards = document.querySelectorAll('.product-card');
  
  // Staggered entry animation
  mainTimeline.fromTo(productCards,
    {
      x: -100,
      opacity: 0,
      scale: 0.9,
      rotation: -2
    },
    {
      x: 0,
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 1.5,
      ease: 'power2.out',
      stagger: {
        amount: 4,
        from: 'start'
      }
    },
    2
  );
  
  // ============================================
  // PHASE 3: FLOATING STATE (Continuous)
  // ============================================
  
  // Apply floating motion to each product card
  productCards.forEach((card, index) => {
    // Vertical floating bob
    gsap.to(card, {
      y: '+=8',
      duration: 3 + (index % 3) * 0.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: index * 0.1
    });
    
    // Subtle rotation
    gsap.to(card, {
      rotation: (index % 2 === 0 ? 1 : -1),
      duration: 4 + (index % 2) * 0.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: index * 0.15
    });
    
    // Gentle scale pulse
    gsap.to(card, {
      scale: 1.02,
      duration: 3.5 + (index % 4) * 0.3,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      delay: index * 0.2
    });
  });
  
  // ============================================
  // WATER RIPPLE ANIMATIONS
  // ============================================
  
  // Ripple group 1
  const rippleGroup1 = document.querySelector('.ripple-group-1');
  if (rippleGroup1) {
    const ripples1 = rippleGroup1.querySelectorAll('circle');
    
    gsap.timeline({ repeat: -1, repeatDelay: 3 })
      .to(rippleGroup1, { opacity: 1, duration: 0.3 })
      .fromTo(ripples1[0], 
        { attr: { r: 10 }, opacity: 0.8 },
        { attr: { r: 30 }, opacity: 0, duration: 2, ease: 'power1.out' },
        0
      )
      .fromTo(ripples1[1], 
        { attr: { r: 10 }, opacity: 0.6 },
        { attr: { r: 50 }, opacity: 0, duration: 2.5, ease: 'power1.out' },
        0.3
      )
      .fromTo(ripples1[2], 
        { attr: { r: 10 }, opacity: 0.4 },
        { attr: { r: 70 }, opacity: 0, duration: 3, ease: 'power1.out' },
        0.6
      )
      .to(rippleGroup1, { opacity: 0, duration: 0.3 });
  }
  
  // Ripple group 2 (offset timing)
  const rippleGroup2 = document.querySelector('.ripple-group-2');
  if (rippleGroup2) {
    const ripples2 = rippleGroup2.querySelectorAll('circle');
    
    gsap.timeline({ repeat: -1, repeatDelay: 3, delay: 5 })
      .to(rippleGroup2, { opacity: 1, duration: 0.3 })
      .fromTo(ripples2[0], 
        { attr: { r: 10 }, opacity: 0.8 },
        { attr: { r: 30 }, opacity: 0, duration: 2, ease: 'power1.out' },
        0
      )
      .fromTo(ripples2[1], 
        { attr: { r: 10 }, opacity: 0.6 },
        { attr: { r: 50 }, opacity: 0, duration: 2.5, ease: 'power1.out' },
        0.3
      )
      .fromTo(ripples2[2], 
        { attr: { r: 10 }, opacity: 0.4 },
        { attr: { r: 70 }, opacity: 0, duration: 3, ease: 'power1.out' },
        0.6
      )
      .to(rippleGroup2, { opacity: 0, duration: 0.3 });
  }
  
  // ============================================
  // PHASE 4: LOOP TRANSITION (14-15s)
  // ============================================
  
  // Smooth transition back to beginning
  mainTimeline.to('.background-image', {
    scale: 1.05,
    duration: 1,
    ease: 'power1.inOut'
  }, 14);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeTemplate);
} else {
  initializeTemplate();
}
