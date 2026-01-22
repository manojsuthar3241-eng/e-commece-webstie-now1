# Luxury Furniture E-Commerce Website

A modern, premium e-commerce website featuring a stunning hero banner for luxury furniture and home decor.

## Features

- **Luxury Hero Banner**: Wide banner layout with elegant design showcasing luxury living room interiors
- **Modern Design**: Minimalistic, clean design with warm color palette
- **Responsive Layout**: Fully responsive design that works on all devices
- **Premium Typography**: Beautiful font combinations using Playfair Display and Inter
- **Smooth Animations**: Elegant fade-in and scroll effects
- **E-Commerce Ready**: Product showcase section ready for integration

## Banner Specifications

The hero banner is designed to display:
- Modern furniture
- Luxury living room interior
- Wooden sofa set with beige cushions
- Glass coffee table
- Warm lighting
- Minimalistic design
- Premium home decor
- Clean background
- High resolution
- Wide banner layout
- Professional product photography style

## Setup Instructions

1. **Clone or download** this repository

2. **Open the website**:
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience

3. **Using a Local Server** (Recommended):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```
   
   Then open `http://localhost:8000` in your browser

## Adding Your Banner Image

To replace the placeholder with your actual banner image:

1. **Option 1 - CSS Background Image**:
   - Add your image to the project folder (e.g., `images/banner.jpg`)
   - In `styles.css`, find `.banner-image` and update:
   ```css
   .banner-image {
       background-image: url('images/banner.jpg');
       background-size: cover;
       background-position: center;
   }
   ```

2. **Option 2 - HTML Image Tag**:
   - Replace the `.image-placeholder` div in `index.html` with:
   ```html
   <img src="images/banner.jpg" alt="Luxury Living Room" style="width: 100%; height: 100%; object-fit: cover;">
   ```

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #8B6F47;      /* Main brand color */
    --secondary-color: #D4C4A8;    /* Secondary accent */
    --accent-color: #F5E6D3;       /* Light accent */
    --warm-beige: #F5F1EB;         /* Background tone */
}
```

### Typography
Fonts are loaded from Google Fonts. To change:
- Update the font links in `index.html`
- Modify font-family in `styles.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## File Structure

```
e-coomrece-website/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Next Steps

- Add your actual banner image
- Integrate with a backend/e-commerce platform
- Add product pages
- Implement shopping cart functionality
- Add payment gateway integration

## License

This project is open source and available for personal and commercial use.

---

**Note**: The banner image placeholder is currently displayed. Replace it with your high-resolution luxury furniture image for the best visual impact.