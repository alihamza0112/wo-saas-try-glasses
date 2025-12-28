import React from 'react';

export default function ContactUs() {
    const styles = {
        container: {
            maxWidth: '90%',
            margin: 'auto',
            padding: '20px',
            marginTop: '5%',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            backgroundColor: '#f9f9f9',
            marginBottom: '1%'
        },
        header: {
            textAlign: 'center',
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '20px'
        },
        paragraph: {
            fontSize: '16px',
            color: '#666',
            lineHeight: '1.6',
            marginBottom: '20px'
        },
        innerContainer: {
            padding: '2rem'
        },
        link: {
            color: "#007bff",
            textDecoration: "none"
        }
    };

    return (
        <div style={styles.container}>
                    <div style={styles.innerContainer}>

            <h2 style={styles.header}>Contact Us</h2>
            <p style={styles.paragraph}>
                <strong>Need Assistance or Have Questions?</strong><br/>
                If you have any questions or need assistance with our products, feel free to Mail us at <a href="mailto:help@virtualtry.shop" style={styles.link}>help@virtualtry.shop</a>. Please don't forget to include your store name in your message. We're here to help!
            </p>
            <p style={styles.paragraph}>
                <strong>Lacking the Right Visuals?</strong><br/>
                If your virtual try-on experience is limited by the lack of appropriate PNG images or 3D models, don't hesitate to reach out. Our team is ready to provide personalized visuals tailored to your needs. Contact us today to request a customized quote and enhance your virtual try-on feature.
            </p>
            </div>
        </div>
    );
}
