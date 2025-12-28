import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@wordpress/components';
import * as Woo from '@woocommerce/components';
import { processImage } from "./processImage.js"
import tryonConfig from './glassesConfig.js'
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ProductList() {
  const [uploadedImages, setUploadedImages] = React.useState({});
  const [selectedImages, setSelectedImages] = React.useState({});
  const fileInputRefs = React.useRef({});
  const [uniqueId, setUniqueId] = React.useState(tryonConfig.authDomain);
  const [loadingStatus, setLoadingStatus] = React.useState({});
  const [UploadLoadingStatus, setUploadLoadingStatus] = React.useState({});
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [pageLoading, setPageLoading] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [selectedPreviewImage, setSelectedPreviewImage] = React.useState(null);
  const [showButtons, setShowButtons] = React.useState(false);
  const url = "http://localhost:3000"

  // Reset showButtons to false on component mount
  useEffect(() => {
    setShowButtons(false);
  }, []);

  const handleImageClick = (productId, imageId, altText, imageSrc) => {
    setSelectedImages(prevSelectedImages => {
      const alreadySelected = prevSelectedImages[productId] || [];

      const isAlreadySelected = alreadySelected.some(img => img.imageId === imageId);

      if (isAlreadySelected) {
        // Remove image from selection
        return {
          ...prevSelectedImages,
          [productId]: alreadySelected.filter(img => img.imageId !== imageId),
        };
      } else {
        // Add image to selection
        return {
          ...prevSelectedImages,
          [productId]: [...alreadySelected, { imageId, altText, imageSrc }],
        };
      }
    });

    // Set the selected image for preview
    setSelectedPreviewImage(imageSrc);
    
    // Toggle button visibility
    setShowButtons(!showButtons);
  };

  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  // Define the query function separately
  const fetchProducts = (arg) => {
    const formData = new FormData();
    if (arg) {
      formData.append('page', arg);
    } else {
      formData.append('page', page);
    }
    formData.append('action', 'get_products');

    return fetch(ajaxurl, {
      method: 'POST',
      credentials: 'same-origin',
      body: formData
    }).then(res => res.json());
  };
  // Function to update state with uploaded images for all products
  const updateAllUploadedImages = (productsWithImages) => {
    const newState = {};

    for (const product of productsWithImages) {
      // Check if product has an id and uploadedImages
      if (product.id && Array.isArray(product.uploadedImages)) {
        // Set the uploadedImages directly for the product id
        newState[product.id] = product.uploadedImages;
      }
    }

    setUploadedImages(newState);
  };

  const updateAllSelectedImages = (productsWithImages) => {
    const newState = {};

    for (const product of productsWithImages) {
      // Check if product has an id and selectedImages
      if (product.id && Array.isArray(product.selectedImages)) {
        // Initialize the array with selectedImages
        newState[product.id] = product.selectedImages;
      }
    }

    setSelectedImages(newState);
  };


  const updateSelectedImagesProxy = (selectedImagesForProduct, productId) => {

    const formData = new FormData();
    formData.append('productId', productId);
    formData.append('uniqueId', uniqueId);
    formData.append('selectedImages', JSON.stringify(selectedImagesForProduct));

    axios.post(`${url}/activate`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }).then((response) => {
      toast(response.data.message, { type: 'success' });

    }).catch((error) => {
      if (error.response.data.message) {
        toast(error.response.data.message, { type: 'error' });
      } else {
        toast('An error occurred while activating virtual try-on. Please try again.', { type: 'error' });
      }

      if(error.response.data.limit){
        // from the array of selectedImagesForProduct we can remove the until limit element
        // update the state with the new array
        setSelectedImages(prevState => ({
          ...prevState,
          [productId]:error.response.data.limit ,
        }));
      }
      

    }).finally(() => {
      setLoadingStatus((prevStatus) => ({
        ...prevStatus,
        [productId]: false,
      }));
    })
  }

  const UpdateSelection = async (productId) => {
    setLoadingStatus((prevStatus) => ({
      ...prevStatus,
      [productId]: true,
    }));
    // Accessing the selected images for the specific product
    const selectedImagesForProduct = selectedImages[productId] || [];


    // await updateSelectedImages(selectedImagesForProduct, productId);
    await updateSelectedImagesProxy(selectedImagesForProduct, productId)


  }


  const {
    isLoading: isLoadingProducts,
    error: errorProducts,
    data: products,
  } = useQuery({
    queryKey: ['products'],
    queryFn: () => fetchProducts(1)
  });
  const [ProductsList, setProductsList] = React.useState(products)



  const fetchAllDBProxy = async () => {
    const formData = new FormData();
    formData.append('uniqueId', uniqueId);

    try {
      const response = await axios.post(`${url}/fetch`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data; // Return the data to be consumed by useQuery
    } catch (error) {
      return []; // Return an empty array in case of error
    }
  };




  const {
    isLoading: isLoadingFetchDB,
    error: errorFetchDB,
    data: FetchDB,
  } = useQuery({
    queryKey: ['FetchDB'],
    queryFn: () => fetchAllDBProxy(),
  });


  // Consolidated function
  const updateAllData = (data) => {
    updateAllUploadedImages(data);
    updateAllSelectedImages(data);
  };

  useEffect(() => {
    // Generate unique ID for the current document
    if (FetchDB) {
      updateAllData(FetchDB)
    }
  }, [FetchDB]);



  useEffect(() => {
    // Generate unique ID for the current document
    if (products) {
      // update the state of the Page
      setPage(products.data.page);
      setTotalPages(products.data.total_pages);
      setProductsList(products);
      
      // Set the first product as selected if there are products
      if (products.data.products && products.data.products.length > 0 && !selectedProduct) {
        setSelectedProduct(products.data.products[0].id);
      }
    }
  }, [products]);


  const PageLoading = () => {
    return <Woo.Section
      component="article"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <Woo.H>Fetching Product Information...</Woo.H>
      <Woo.Spinner />
    </Woo.Section>
  }
  if (isLoadingProducts  || isLoadingFetchDB) {
    return <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <PageLoading />
    </span>
  }

  if (errorProducts  || errorFetchDB) {
    return <span>Error: {errorProducts?.message || errorFetchDB?.message}</span>;
  }




  const DeleteButtonProxy = async (productId, imageId) => {

    setLoadingStatus((prevStatus) => ({
      ...prevStatus,
      [productId]: true,
    }));

    const imageObjectToRemove = uploadedImages[productId].find(img => img.imageId === imageId);
    const updatedImagesForUpload = uploadedImages[productId]?.filter(img => img.imageId !== imageId) || [];
    const updatedImagesForSelection = selectedImages[productId]?.filter(img => img.imageId !== imageId) || [];

    // Update the state with the new array
    setUploadedImages(prevState => ({
      ...prevState,
      [productId]: updatedImagesForUpload,
    }));
    // Update the state with the new array
    setSelectedImages(prevState => ({
      ...prevState,
      [productId]: updatedImagesForSelection,
    }));

    const formData = new FormData();
    formData.append('productId', productId);
    formData.append('uniqueId', uniqueId);
    formData.append('imageId', imageId);
    formData.append('imageObject', JSON.stringify(imageObjectToRemove));
    axios.post(`${url}/delete`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }).then((response) => {
      toast('Image/Model deleted successfully', { type: 'success' });

    }).catch((error) => {
      toast('An error occurred while deletion. Please try again.', { type: 'error' });

    }).finally(() => {
      setLoadingStatus((prevStatus) => ({
        ...prevStatus,
        [productId]: false,
      }));
    })
  }


  const handleNextPage = async (arg) => {
    setPageLoading(true)
    setPage(arg);
    await fetchProducts(arg).then((pre) => {

      setProductsList(pre)
    }).catch(error => {
      console.error("Failed to fetch products: ", error);
    })
    setPageLoading(false);

  }


  const UploadUsingProxy = async (formData, productId) => {

    axios.post(`${url}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: function (progressEvent) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(percentCompleted);

        // Here, you can handle UI updates for the progress bar.
      }
    })
      .then(function (response) {
        // show toast here

        const url = response.data.url;
        const ImageId = response.data.imageId;
        const altText = 'Custom Image Upload';
        setUploadedImages(prevState => ({
          ...prevState,
          [productId]: [{ imageId: ImageId, altText: altText, imageSrc: url }, ...(prevState[productId] || [])]
        }));


        setLoadingStatus(prevStatus => ({
          ...prevStatus,
          [productId]: false
        }));

        setUploadLoadingStatus(prevStatus => ({
          ...prevStatus,
          [productId]: false
        }));

        // Make sure buttons are hidden after upload
        setShowButtons(false);

        toast('File Upload Successful', { type: 'success' });


      })
      .catch(function (error) {
        // show toast here
        setLoadingStatus(prevStatus => ({
          ...prevStatus,
          [productId]: false
        }));

        setUploadLoadingStatus(prevStatus => ({
          ...prevStatus,
          [productId]: false
        }));

        if (error.response.data.message) {
          toast(error.response.data.message, { type: 'error' });
        } else {
          toast('An error occurred while uploading the image. Please try again.', { type: 'error' });
        }
      });

  }
  const startUploadProxy = async (productId) => {
    const fileInput = fileInputRefs.current[productId];

    if (fileInput && fileInput.files.length > 0) {
      // Make sure buttons are hidden when uploading starts
      setShowButtons(false);
      
      setLoadingStatus((prevStatus) => ({
        ...prevStatus,
        [productId]: true,
      }));
      setUploadLoadingStatus((prevStatus) => ({
        ...prevStatus,
        [productId]: true,
      }));

      const file = fileInput.files[0];
      if (file) {

        const fileExtension = file.name.split('.').pop().toLowerCase();

        const allowedExtensions = ['png', 'glb', 'gltf']; // Add or remove file types as needed
        const allowedExtensionPNG = ['png']; // Only allow PNG for specific plans

        if (!allowedExtensions.includes(fileExtension)) {
          //toast here
          toast('Only Images with png, glb, and gltf extensions are allowed.', { type: 'error' });
          // For all other plans, check against the full list of allowed file types
          setLoadingStatus(prevStatus => ({
            ...prevStatus,
            [productId]: false
          }));

          setUploadLoadingStatus(prevStatus => ({
            ...prevStatus,
            [productId]: false
          }));
          return;
        }


        if (fileExtension == 'png') {
          // process image and upload
          processImage(file, processedFile => {

            const formData = new FormData();
            formData.append('file', processedFile);
            formData.append('productId', productId);
            formData.append('uniqueId', uniqueId);
            UploadUsingProxy(formData, productId);

          })

        } else {

          const formData = new FormData();
          formData.append('file', file);
          formData.append('productId', productId);
          formData.append('uniqueId', uniqueId);
          await UploadUsingProxy(formData, productId);


        }
      }
    }
  };

  const selectAll = (productId) => {
    if (uploadedImages[productId] && uploadedImages[productId].length > 0) {
      // Select all images for this product
      const allImages = uploadedImages[productId].map(img => ({
        imageId: img.imageId,
        altText: img.altText,
        imageSrc: img.imageSrc
      }));
      setSelectedImages(prevState => ({
        ...prevState,
        [productId]: allImages
      }));
    }
  };

  const removeBackground = () => {
    // This is a placeholder for BG removal functionality
    toast('Background removal is in progress...', { type: 'info' });
  };

  // Get the current selected product data
  const currentProduct = ProductsList?.data?.products?.find(p => p.id === selectedProduct);
  
  // Function to handle product change if needed
  const handleProductChange = (productId) => {
    setSelectedProduct(productId);
    // Hide buttons when changing products
    setShowButtons(false);
  };

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    cardContainer: {
      border: '1px solid #eee',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      backgroundColor: '#fff'
    },
    uploadButton: {
      display: 'flex',
      justifyContent: 'center',
      padding: '15px',
      borderBottom: '1px solid #eee'
    },
    mainContent: {
      display: 'flex',
      flexWrap: 'wrap'
    },
    leftPanel: {
      flex: '1',
      padding: '15px',
      borderRight: '1px solid #eee',
      minWidth: '300px'
    },
    rightPanel: {
      flex: '1',
      padding: '15px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minWidth: '300px'
    },
    actionRow: {
      display: 'flex',
      gap: '10px',
      padding: '10px 15px',
      marginBottom: '10px'
    },
    glassesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      marginTop: '15px'
    },
    glassItem: {
      border: '1px solid #ddd',
      borderRadius: '4px',
      padding: '10px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '80px',
      position: 'relative',
      cursor: 'pointer'
    },
    selected: {
      border: '2px solid #007bff'
    },
    checkmark: {
      position: 'absolute',
      top: '5px',
      right: '5px',
      backgroundColor: 'rgba(0, 123, 255, 0.75)',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white'
    },
    previewImage: {
      maxWidth: '100%',
      maxHeight: '300px',
      objectFit: 'contain'
    },
    buttonRow: {
      display: 'flex',
      padding: '15px',
      borderTop: '1px solid #eee'
    },
    cancelButton: {
      flex: '1',
      marginRight: '5px',
      border: '1px solid #ddd',
      backgroundColor: '#f7f7f7',
      borderRadius: '4px',
      padding: '10px',
      cursor: 'pointer'
    },
    activateButton: {
      flex: '1',
      marginLeft: '5px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      padding: '10px',
      cursor: 'pointer'
    },
    popularSection: {
      marginTop: '20px'
    },
    popularTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0 0 15px'
    },
    fileInputHidden: {
      display: 'none'
    },
    uploadButtonBlue: {
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      padding: '8px 16px',
      cursor: 'pointer'
    }
  };


  return (
    <div className="tryon-glasses-container">
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* Top Upload Button Card */}
      <div className="upload-card">
        <Button
          isPrimary
          onClick={() => fileInputRefs.current[selectedProduct]?.click()}
          disabled={UploadLoadingStatus[selectedProduct]}
          icon="cloud-upload"
        >
          Upload Glasses
        </Button>
        <input
          type="file"
          ref={(el) => (fileInputRefs.current[selectedProduct] = el)}
          style={{ display: 'none' }}
          onChange={(e) => startUploadProxy(selectedProduct, e)}
          multiple
          accept="image/*"
        />
      </div>
      
      {/* Main Content Area */}
      <div className="content-area">
        {/* Left Side - Glasses Grid */}
        <div className="glasses-grid-container">
          {showButtons && (
            <div className="action-buttons">
              <Button isSecondary onClick={removeBackground}>Remove BG</Button>
              <Button isSecondary onClick={() => selectAll(selectedProduct)}>Select All</Button>
            </div>
          )}
          
          <div className="glasses-grid">
            {/* Display upload thumbnail if product is selected - MOVED TO FIRST POSITION */}
            {selectedProduct && (
              <div 
                className={`glasses-item ${selectedPreviewImage ? 'selected' : ''}`}
                onClick={() => {
                  if (selectedPreviewImage) {
                    setShowButtons(!showButtons);
                  }
                }}
              >
                <img 
                  src={selectedPreviewImage || "https://via.placeholder.com/150?text=Upload+Image"} 
                  alt="Selected Person" 
                  className="glasses-thumbnail" 
                />
              </div>
            )}
            
            {/* Uploaded glasses images */}
            {(uploadedImages[selectedProduct] || []).map((image, index) => (
              <div 
                key={image.imageId} 
                className={`glasses-item ${selectedImages[selectedProduct]?.some(img => img.imageId === image.imageId) ? 'selected' : ''}`}
                onClick={() => handleImageClick(selectedProduct, image.imageId, image.altText, image.imageSrc)}
              >
                <img src={image.imageSrc} alt={`Glasses ${index + 1}`} className="glasses-thumbnail" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Side - Preview Area */}
        <div className="preview-container">
          <div className="preview-image">
            {selectedPreviewImage ? (
              <img 
                src={selectedPreviewImage} 
                alt="Preview" 
                className="preview-img" 
              />
            ) : (
              <div className="empty-preview">
                Select an image to preview
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Bottom Action Buttons */}
      {showButtons && (
        <div className="action-footer">
          <Button isSecondary onClick={() => {
            setShowButtons(false);
            console.log('Cancel');
          }}>
            Cancel
          </Button>
          <Button 
            isPrimary 
            onClick={() => {
              UpdateSelection(selectedProduct);
              setShowButtons(false);
            }}
            disabled={loadingStatus[selectedProduct]}
          >
            Activate
          </Button>
        </div>
      )}
      
      {/* Popular Glasses Section */}
      <div className="popular-glasses">
        <h2>Popular Glasses</h2>
        <div className="popular-glasses-grid">
          {/* Popular glasses would be loaded here */}
        </div>
      </div>
      
      {/* Products Section - New Scrollable Product Grid */}
      <div className="products-section">
        <h2 style={{ color: '#7b61ff', margin: '30px 0 20px 0', fontWeight: 700 }}>Products</h2>
        <div className="products-scroll-grid">
          {[
            {
              name: 'Classic Aviator',
              desc: 'Timeless aviator sunglasses with metal frame',
              price: '$129.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=400&h=400&q=80',
            },
            {
              name: 'Modern Cat Eye',
              desc: 'Trendy cat eye glasses for a bold look',
              price: '$89.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=400&h=400&q=80',
            },
            {
              name: 'Round Retro',
              desc: 'Vintage round glasses with gold rim',
              price: '$99.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=400&h=400&q=80',
            },
            {
              name: 'Sporty Shield',
              desc: 'Wrap-around sports sunglasses',
              price: '$109.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=400&h=400&q=80',
            },
            {
              name: 'Minimalist Clear',
              desc: 'Lightweight clear frame for everyday use',
              price: '$79.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=400&h=400&q=80',
            },
            {
              name: 'Bold Square',
              desc: 'Statement square glasses for a modern look',
              price: '$119.99',
              status: 'active',
              image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=facearea&w=400&h=400&q=80',
            },
          ].map((product, idx) => (
            <div className="product-card" key={idx}>
              <img src={product.image} alt={product.name} className="product-img" />
              <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="product-meta">
                  <span className="product-status active">● {product.status}</span>
                  <span className="product-price">{product.price}</span>
                </div>
                <button className="product-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .tryon-glasses-container {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
          max-width: 100%;
          margin: 0 auto;
          padding: 20px;
        }
        
        .upload-card {
          background: #fff;
          border-radius: 4px;
          padding: 20px;
          text-align: center;
          margin-bottom: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .content-area {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .glasses-grid-container {
          flex: 1;
          background: #fff;
          border-radius: 4px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .action-buttons {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }
        
        .glasses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: 15px;
        }
        
        .glasses-item {
          border: 1px solid #ddd;
          border-radius: 4px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          height: 120px;
          transition: all 0.2s ease;
        }
        
        .glasses-item.selected {
          border: 2px solid #4087f1;
        }
        
        .glasses-thumbnail {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .preview-container {
          flex: 1;
          background: #fff;
          border-radius: 4px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .preview-image {
          width: 100%;
          height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .preview-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        
        .empty-preview {
          color: #888;
          font-size: 16px;
        }
        
        .action-footer {
          display: flex;
          justify-content: space-between;
          background: #fff;
          border-radius: 4px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .popular-glasses {
          background: #fff;
          border-radius: 4px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .popular-glasses h2 {
          margin-top: 0;
          margin-bottom: 15px;
        }
        
        .popular-glasses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 15px;
        }
        
        .products-section {
          margin: 40px 0 0 0;
        }
        .products-scroll-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 24px;
          max-height: 480px;
          overflow-y: auto;
          overflow-x: hidden;
          padding-right: 8px;
          background: #f8f8fc;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(123,97,255,0.07);
        }
        .product-card {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.07);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 18px 12px 16px 12px;
          min-height: 340px;
        }
        .product-img {
          width: 100%;
          height: 140px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 12px;
        }
        .product-info {
          width: 100%;
          text-align: left;
        }
        .product-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #7b61ff;
          margin: 0 0 4px 0;
        }
        .product-desc {
          font-size: 0.95rem;
          color: #444;
          margin: 0 0 10px 0;
        }
        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .product-status.active {
          color: #1db954;
          font-weight: 600;
        }
        .product-price {
          color: #7b61ff;
          font-weight: 700;
        }
        .product-btn {
          width: 100%;
          background: #7b61ff;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 8px 0;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .product-btn:hover {
          background: #5a3fd2;
        }
      `}</style>
    </div>
  );
}

export default ProductList;