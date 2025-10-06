#!/bin/bash
# MODIFIED BY Perplexity: Image optimization script

echo "🖼️ Optimizing images for web performance..."

# Check if cwebp is installed
if ! command -v cwebp &> /dev/null; then
    echo "⚠️ cwebp not found. Install with: sudo apt install webp"
    echo "💡 Skipping WebP conversion..."
    exit 0
fi

# Create optimized directory
mkdir -p assets/optimized

# Convert PNG/JPG to WebP
for img in assets/*.{png,jpg,jpeg}; do
    if [ -f "$img" ]; then
        filename=$(basename "$img")
        name="${filename%.*}"

        echo "Converting $filename to WebP..."
        cwebp -q 80 "$img" -o "assets/optimized/${name}.webp"

        # Also create a smaller version for thumbnails
        cwebp -q 60 -resize 400 0 "$img" -o "assets/optimized/${name}-thumb.webp"
    fi
done

echo "✅ Image optimization completed!"
echo "📁 Optimized images saved in assets/optimized/"
