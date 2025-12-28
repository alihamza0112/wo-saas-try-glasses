import React from 'react';
import GuideOne3d from "./images/3dguide1.png"
import GuideTwo3d from "./images/3dguide2.png"
import GuideThree3d from "./images/3dguide3.png"
import GuideFour3d from "./images/3dguide4.png"
import GuideTwo2d from "./images/2dguide3.png"



const GuideFor3D = () => {
    const styles = {
        container: {
            maxWidth: '90%',
            margin: 'auto',
            padding: '20px',
            marginTop: '5%',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            backgroundColor: '#f9f9f9'
        },
        innerContainer: {
            padding: '2rem'
        },
        header: {
            textAlign: 'center',
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '20px'
        },
        stepHeader: {
            marginTop: '1%'
        },
        list: {
            marginTop: '1%',
            marginLeft: '2%',
            padding: '10px',
            backgroundColor: '#f9f9f9',
            listStyleType: 'disc', // or 'circle', 'square', etc.
            color: '#333', // text color
            fontSize: '16px', // font size
        },
        p: {
            fontSize: '16px', // font size

        },
        imageContainer: {
            border: '1px solid #ccc',
            padding: '10px',
            textAlign: 'center',
            marginBottom: '20px'
        },
        image: {
            maxWidth: '100%',
            height: 'auto',
            objectFit: 'contain'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.innerContainer}>
                <h2 style={styles.header}>How to Use VirtualTry Glasses for 3D</h2>
                <h2 style={styles.stepHeader}>Step 1: Upload 3D Model of your Product</h2>
                <p style={styles.p}>
                    Upload a 3D model of your product. Ensure that the Model meets the following requirements:
                </p>
                <ul style={styles.list}>
                    <li>The model must be placed at the center of the grid. You can use 
                        <a style={{
                            color: "#007bff",
                            borderRadius: "5px",
                            textDecoration: "none",
                        }} href={`https://threejs.org/editor/`} target="_blank"> threejs.org/editor</a> to verify this [IMPORTANT].
                    </li>
                    <li>Inside 
                        <a style={{
                            color: "#007bff",
                            borderRadius: "5px",
                            textDecoration: "none",
                        }} href={`https://threejs.org/editor/`} target="_blank"> threejs.org/editor</a>, click File → Import to load the model. After adjusting its placement, navigate to File → Export → GLB/GLTF to export the corrected model for use.
                    </li>
                    <li>Ensure the model is well-lit and positioned facing forward. [IMPORTANT]</li>
                    <li>Look at the Example Model Placement Below</li>
                </ul>
                <div style={styles.imageContainer}>
                    <img src={GuideOne3d} alt="Front View of 3D Model" style={styles.image} />
                    <p>Front View</p>
                    <img src={GuideTwo3d} alt="Top View of 3D Model" style={styles.image} />
                    <p>Top View</p>
                    <img src={GuideThree3d} alt="Side View of 3D Model" style={styles.image} />
                    <p>Side View</p>
                </div>

                <h2 style={styles.stepHeader}>Step 2: Upload the Model</h2>
                <ul style={styles.list}>
                    <li>Go to Products Route of the Application to upload the model for the virtual try-on.</li>
                    <li>Virtual try-ons will only be available for products that have an uploaded and selected model, allowing you to choose which products can be used for this feature.</li>
                    <li>Look at the Example Model Below</li>
                    <li>[ Note ]  The Image Below is just a Placeholder for the 3D Model.</li>
                </ul>
                <div style={styles.imageContainer}>
                    <img src={GuideFour3d} alt="Model Selection" style={styles.image} />
                </div>

                <h2 style={styles.stepHeader}>Step 3: Try On Glasses</h2>
                <p style={styles.p}>
                    Once your model is selected, you'll be able to try glasses virtually on the Product Page. Adjust the frames as needed to fit your face.
                </p>
                <div style={styles.imageContainer}>
                    <img src={GuideTwo2d} alt="Model Selection" style={styles.image} />
                </div>
            </div>
        </div>

    );
};

export default GuideFor3D;
