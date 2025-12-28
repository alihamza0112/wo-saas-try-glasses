export const processImage = (file, callback) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
  
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
  
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const mask = new Uint8ClampedArray(data.length / 4);
  
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 0) {
          mask[i / 4] = 255;
        }
      }
  
      for (let i = 0; i < data.length; i += 4) {
        data[i + 3] = mask[i / 4];
      }
  
      ctx.putImageData(imageData, 0, 0);
      const objectBbox = getObjectBBox(mask, canvas.width, canvas.height);
  
      canvas.width = objectBbox.width;
      canvas.height = objectBbox.height;
      ctx.drawImage(img, objectBbox.x, objectBbox.y, objectBbox.width, objectBbox.height, 0, 0, objectBbox.width, objectBbox.height);
  
      canvas.toBlob(blob => {
        const newFile = new File([blob], file.name, { type: 'image/png', lastModified: Date.now() });
        callback(newFile);
      }, 'image/png');
    };
  };
  
  const getObjectBBox = (mask, width, height) => {
    let minX = width, minY = height, maxX = 0, maxY = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (mask[y * width + x] === 255) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }
    return {
      x: minX,
      y: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1
    };
  };
  