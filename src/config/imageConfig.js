// Image Configuration
// Since we're using existing images as-is, we'll use single size for now
// Future enhancement: create multiple sizes (thumbnail: 300px, medium: 800px, full: 1920px)

const imageConfig = {
  sizes: {
    thumbnail: 300,
    medium: 800,
    full: 1920
  },
  basePath: '/images/gallery/',
  // Naming convention for future optimization:
  // {imageName}-thumb.jpg, {imageName}-medium.jpg, {imageName}-full.jpg
  namingPattern: {
    thumbnail: '-thumb',
    medium: '-medium',
    full: '-full'
  }
};

export default imageConfig;
