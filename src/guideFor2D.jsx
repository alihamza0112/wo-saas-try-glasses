import React from 'react';
import sunglasses from "./images/sunglasses.png";
import GuideOne2d from "./images/2dguide2.png"
import GuideTwo2d from "./images/2dguide3.png"


const GuideFor2D = () => {
    const styles = {
        container: {
            maxWidth: '90%',
            margin: 'auto',
            padding: '20px',
            marginTop:'5%',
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
                fontWeight:'bold',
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
                <h2 style={styles.header}>How to Use VirtualTry Glasses for 2D</h2>
                <h2 style={styles.stepHeader}>Step 1: Upload Image of your Product</h2>
                <p style={styles.p}>Choose a Picture of your Product. Ensure that the image is of high quality and meets the following requirements:</p>
                <ul style={styles.list}>
                    <li>The image should not include the temples (sides) of the glasses for 2D try-on.</li>
                    <li>Make sure the image is well-lit and taken from the front.</li>
                    <li>Ensure that the background of the image is removed; it should be transparent.</li>                    
                    <li>Look at the Example Image Below</li>
                </ul>
                <div style={styles.imageContainer}>
                    <img src={sunglasses} alt="Sunglasses Image" style={styles.image} />
                </div>

                <h2>Step 2: Select the Image or Upload</h2>
                <ul style={styles.list}>
                    <li>Click the Image on the Products Route of the Application to select the images you want to use for the virtual try-on.</li>
                    <li>Virtual Try will only work on Products with selected images so you can choose which products can be used for virtual try on.</li>
                    <li>Look at the Example Image Below</li>
                </ul>
                <div style={styles.imageContainer}>
                    <img src={GuideOne2d} alt="Image Selection Image" style={styles.image} />
                </div>

                <h2>Step 3: Try On Glasses</h2>
                <p style={styles.p}>Once your image is Selected, you'll be able to select different glasses frames to try on virtually on Product Page. Adjust the frames as needed to fit your face.</p>
                <div style={styles.imageContainer}>
                    <img src={GuideTwo2d} alt="Model Selection" style={styles.image} />
                </div>
            </div>
        </div>
    );
};

export default GuideFor2D;
