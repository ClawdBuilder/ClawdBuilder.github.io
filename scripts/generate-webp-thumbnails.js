/**
 * Script to generate WebP thumbnails from existing project images
 * Run with: node scripts/generate-webp-thumbnails.js
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const IMAGES = [
  'Screenshot.png',
  'DH.jpg',
  'lately.jpg',
  'HS.jpg',
  'Portfolio.jpg',
  'Student-Management-System.png'
];

const SIZES = {
  thumb: { width: 400, height: 240, quality: 80 },
  medium: { width: 800, height: 480, quality: 85 },
  large: { width: 1200, height: 720, quality: 90 }
};

async function generateWebPThumbnails() {
  console.log('🖼️  Generating WebP thumbnails...');
  
  for (const image of IMAGES) {
    const inputPath = path.join(PUBLIC_DIR, image);
    
    if (!fs.existsSync(inputPath)) {
      console.warn(`⚠️  Image not found: ${image}`);
      continue;
    }
    
    const baseName = path.parse(image).name;
    
    for (const [sizeName, config] of Object.entries(SIZES)) {
      const outputPath = path.join(PUBLIC_DIR, `${baseName}_${sizeName}.webp`);
      
      try {
        await sharp(inputPath)
          .resize(config.width, config.height, {
            fit: 'cover',
            position: 'center'
          })
          .webp({ quality: config.quality })
          .toFile(outputPath);
          
        console.log(`✅ Generated: ${baseName}_${sizeName}.webp`);
      } catch (error) {
        console.error(`❌ Failed to generate ${baseName}_${sizeName}.webp:`, error.message);
      }
    }
  }
  
  console.log('🎉 WebP thumbnail generation complete!');
}

// Check if sharp is installed
try {
  require.resolve('sharp');
  generateWebPThumbnails().catch(console.error);
} catch (error) {
  console.error('❌ Sharp is not installed. Please run: npm install sharp --save-dev');
  console.log('📝 Alternative: Use online tools to convert images to WebP format manually.');
  console.log('📝 Place them in the public folder with naming convention: originalname_thumb.webp');
}