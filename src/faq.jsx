import React, { useState } from 'react';

export default function FAQ() {
    const [faqs, setFaqs] = useState([
        { id: 3, question: "Why don't I see the 'Try On' button on some products?", answer: "The 'Try On' button appears only for products where a virtual try-on image or model has been specifically selected." },
        { id: 4, question: "What should I do if the try-on accuracy is not satisfactory?", answer: "Try-on accuracy depends on the quality of the uploaded image or 3D model. For further assistance, contact us." },
        { id: 5, question: "How is my privacy protected when using the virtual try-on feature?", answer: "We do not store any photos, ensuring that your information is secure and private." },
        { id: 6, question: "How can I improve the visuals for the virtual try-on feature?", answer: "Contact our team for customized visual creation services." },
        { id: 7, question: "What happens if the virtual try-on feature is slow?", answer: "The speed of the try-on feature can depend on your device's performance and internet connection." },
        { id: 8, question: "Are there any device requirements for using the virtual try-on feature?", answer: "Our feature works on most modern devices with a camera and internet connection." },
        { id: 9, question: "Can I use the virtual try-on feature on any product?", answer: "This feature is available for products set up with the appropriate virtual try-on assets." },
        { id: 10, question: "How do I contact support if I need help?", answer: "Email us at help@virtualtry.shop with your store name for faster service." }
    ]);

    const styles = {
        container: {
            maxWidth: '90%',
            margin: 'auto',
            padding: '20px',
            marginTop:'5%',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            backgroundColor: '#f9f9f9',
            marginBottom:'1%'
        },
        question: {
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#333',
            margin: '20px 0 10px'
        },
        innerContainer: {
            padding: '2rem'
        },
        answer: {
            fontSize: '16px',
            color: '#666',
            lineHeight: '1.6'
        },
        header: {
            textAlign: 'center',
            fontSize: '20px',
            fontWeight:'bold',
            marginBottom: '20px'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.innerContainer}>
            <h2 style={styles.header}>Frequently Asked Questions</h2>
            {faqs.map(faq => (
                <div key={faq.id}>
                    <h3 style={styles.question}>{faq.question}</h3>
                    <p style={styles.answer}>{faq.answer}</p>
                </div>
            ))}
        </div>
        </div>
    );
}
