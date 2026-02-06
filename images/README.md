# Extension Icons

This folder should contain the extension icons in three sizes:

- **icon-16.png** - 16x16 pixels (toolbar icon)
- **icon-48.png** - 48x48 pixels (extension management page)
- **icon-128.png** - 128x128 pixels (Chrome Web Store)

## Creating Icons

### Option 1: Online Tools
- [Favicon Generator](https://www.favicon-generator.org/)
- [Icon Generator](https://www.icon-generator.com/)

### Option 2: Design Software
- Figma (free)
- Adobe XD
- Photoshop

### Option 3: Python Script

```python
from PIL import Image, ImageDraw

def create_icon(size, filename):
    # Create neon background
    img = Image.new('RGBA', (size, size), (10, 14, 39, 255))
    draw = ImageDraw.Draw(img)
    
    # Draw neon green circle
    margin = size // 8
    draw.ellipse([margin, margin, size-margin, size-margin], 
                 fill=(0, 255, 136, 255), outline=(0, 212, 255, 255), width=2)
    
    img.save(filename)

# Generate all sizes
create_icon(16, 'icon-16.png')
create_icon(48, 'icon-48.png')
create_icon(128, 'icon-128.png')
```

## Design Guidelines

- **Style** : Futuristic, tech-forward
- **Colors** : Neon green (#00ff88) on dark background (#0a0e27)
- **Shape** : Circle or lightning bolt
- **Simplicity** : Should be recognizable at small sizes

## Note

The extension will work without icons, but they won't display properly in the toolbar and Chrome Web Store. Make sure to add them before publishing!
