const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Enable CORS for all routes
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Routes
app.post('/upload', upload.single('file'), (req, res) => {
  const file = req.file;
  const productId = req.body.productId;
  const uniqueId = req.body.uniqueId;
  
  if (!file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  
  // Create a response with the file URL and a generated imageId
  const url = `http://localhost:${port}/uploads/${file.filename}`;
  const imageId = Date.now().toString();
  
  console.log(`File uploaded: ${file.filename}, Product ID: ${productId}, Unique ID: ${uniqueId}`);
  
  res.json({
    message: 'File uploaded successfully',
    url,
    imageId
  });
});

app.post('/activate', (req, res) => {
  const productId = req.body.productId;
  const uniqueId = req.body.uniqueId;
  const selectedImages = req.body.selectedImages;
  
  console.log(`Activate request for Product ID: ${productId}, Unique ID: ${uniqueId}`);
  console.log('Selected Images:', selectedImages);
  
  res.json({
    message: 'Virtual try-on activated successfully'
  });
});

app.post('/fetch', (req, res) => {
  const uniqueId = req.body.uniqueId;
  
  console.log(`Fetch request for Unique ID: ${uniqueId}`);
  
  // Return an empty array as there's no database in this simple server
  res.json([]);
});

app.post('/delete', (req, res) => {
  const productId = req.body.productId;
  const uniqueId = req.body.uniqueId;
  const imageId = req.body.imageId;
  
  console.log(`Delete request for Product ID: ${productId}, Image ID: ${imageId}, Unique ID: ${uniqueId}`);
  
  res.json({
    message: 'Image deleted successfully'
  });
});

app.listen(port, () => {
  console.log(`Proxy server running at http://localhost:${port}`);
}); 