import React, { useEffect, useState } from 'react';
import { Button } from '@wordpress/components';
import axios from "axios";
import { useQuery } from '@tanstack/react-query';
import * as Woo from '@woocommerce/components';
import tryonConfig from './glassesConfig.js'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const planData = [
    {
        title: "Free Plan",
        description: "Free plan features",
        price: "00",
        name: "Free",
        features: [
            "Enable virtual try-on for any product",
            "Select 1 specific image per product",
            "Upload 1 custom 2D image per product",
            "Up to 5 active products",
            "Interactive controls to adjust 2D try-on objects"
        ]
    },
    {
        title: "Basic Plan",
        description: "Basic plan with basic features",
        price: "40",
        name: "Basic Plan",
        features: [
            "Enable virtual try-on for any product",
            "Select 5 specific images per product",
            "Upload 5 custom images per product",
            "Up to 200 active products",
            "Interactive controls to adjust 2D try-on objects"
        ]
    },
    {
        title: "Standard Plan",
        description: "Standard plan with advanced features",
        price: "80",
        name: "Standard Plan",
        features: [
            "All features of the Basic Plan",
            "Upload and select 7 assets per product (includes a 3D model)",
            "Select both 2D and 3D models per product",
            "Up to 400 active products",
            "Interactive controls to adjust try-on objects (3D and 2D)"
        ]
    },
    {
        title: "Premium Plan",
        description: "Premium plan with Priority Support",
        price: "120",
        name: "Premium Plan",
        features: [
            "All features of the Standard Plan",
            "Upload and select 9 assets per product (includes a 3D model)",
            "Up to 600 active products",
            "Priority support"
        ]
    },
];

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
        fontWeight: 'bold',
        marginBottom: '20px'
    }
};



export default function BillingPage() {
    const url = "https://virtual-proxy.vercel.app"
    //const url = "http://localhost:3000"

    const [disableButton, setDisableButton] = useState(false);
    const [uniqueId, setUniqueId] = useState(tryonConfig.authDomain);
    const [currentPlan, setCurrentPlan] = useState('Free');
    const [planStatus, setPlanStatus] = useState('active');
    const [planEndDate, planSetEndDate] = useState('2021-12-31');
    const [planNext_payment_date, planSetNext_payment_date] = useState(null)


    const fetchPlan = async () => {
        const formData = new FormData();
        formData.append('uniqueId', uniqueId);

        try {
            const response = await axios.post(`${url}/getsub`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            return response.data;

        } catch (error) {
            return 'Free'; // Return an empty array in case of error
        }
    };

    const {
        isLoading: isLoadingPlan,
        error: errorPlan,
        data: plan,
    } = useQuery({
        queryKey: ['plan'],
        queryFn: () => fetchPlan(),
        // staleTime: 180000, // Data will be considered fresh for 3 minutes (180,000 milliseconds)
        // refetchInterval: 180000, // Data will be refetched every 3 minutes (180,000 milliseconds)
        // enabled: true,
    });


    useEffect(() => {
        if (plan) {
            if (plan.planName === 'Free' || plan.planName === null) {
                setCurrentPlan('Free');
            }
            // This means the Plan is currently Active
            else if ((plan.status === 'active' || plan.status == 'paused') && plan.end_date === null) {
                setCurrentPlan(plan.planName);
                setPlanStatus(plan.status);
                planSetNext_payment_date(plan.next_payment_date)
                planSetEndDate(null)
                // This means the plan is cancelled and the end_date is not null
            } else if (plan.status === 'canceled' && plan.next_payment_date === null) {
                setCurrentPlan(plan.planName);
                setPlanStatus(plan.status);
                planSetEndDate(plan.end_date);
                planSetNext_payment_date(null)
                // If there are missing fields then it means the Plan is free.
            } else {
                setCurrentPlan('Free');
            }
        }
    }, [plan]);


    const PageLoading = () => {
        return <Woo.Section
            component="article"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
            <Woo.H>Fetching Billing Information...</Woo.H>
            <Woo.Spinner />
        </Woo.Section>
    }

    if (uniqueId === null || uniqueId === undefined || isLoadingPlan) {
        return <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <PageLoading />
        </span>
    }

    const UpgradePlan = (PlanName) => {
        // Disable the buttons
        setDisableButton(true);
        const formData = new FormData();
        formData.append('uniqueId', uniqueId);
        formData.append('planName', PlanName);

        axios.post(`${url}/upgrade`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }).then((response) => {
            // rediret to confirmationURL inside response.data.confirmationURL
            window.location.replace(response.data.confirmationUrl);
        }).catch((error) => {
            if (error.response.data.message) {
                toast(error.response.data.message, { type: 'error' });
            } else {
                toast('An error occurred while Billing. Please try again.', { type: 'error' });
            }

        }).finally(() => {
            // Enable the buttons Again
            setDisableButton(false);
        })
    }

    const cancelSubscription = () => {
        // Show the alert window to confirm the cancellation of the subscription
        const confirmCancel = window.confirm('Are you sure you want to cancel your subscription?');
        if (!confirmCancel) {
            return; // If user does not confirm, exit the function early
        }

        if (currentPlan === 'Free') {
            toast('You are already a Free user. No action needed to cancel the subscription.', { type: 'info' });
            return;
        }

        // Disable the button to prevent multiple requests
        setDisableButton(true);
        const formData = new FormData();
        formData.append('uniqueId', uniqueId);

        // Make a POST request to the server to cancel the subscription
        axios.post(`${url}/cancelsub`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }).then((response) => {
            toast(response?.data?.message, { type: 'success' });
        }).catch((error) => {
            // Show error message using toast
            if (error.response && error.response.data && error.response.data.message) {
                toast(error.response.data.message, { type: 'error' });
            } else {
                toast('An error occurred while canceling the subscription. Please try again.', { type: 'error' });
            }
            // Re-enable the button upon error
            setDisableButton(false);
        }).finally(() => {
            setDisableButton(false);
        });
    };


    return (
        <div style={styles.container}>
            <div style={styles.innerContainer}>
                <ToastContainer />
                <h2 style={styles.header}>Subscription Plans</h2>
                <div className="pricing-page">
                    <div className="plans-container">
                        {planData.map((plan, index) => (
                            <div key={index} style={{ backgroundColor: plan.name === currentPlan ? 'white' : '#FAF9F6' }} className="plan-card">
                                <h3>{plan.title}</h3>
                                <p>{plan.description}</p>
                                <ul>
                                    {plan.features.map((feature, index) => (
                                        <li key={index}> - {feature}</li>
                                    ))}
                                </ul>
                                <p className="price">
                                    {plan.price === "00" ? (
                                        "Free"
                                    ) : (
                                        <span>
                                            ${plan.price}
                                            <sub
                                                style={{
                                                    fontSize: '0.5em', // Makes subscript slightly smaller
                                                    color: 'gray',     // Change color to gray for a subtle effect
                                                    verticalAlign: 'baseline' // Aligns it properly with the text
                                                }}
                                            >
                                                /month
                                            </sub>
                                        </span>
                                    )}
                                </p>

                                {plan.price === "00" ? null
                                    : <div>
                                        {disableButton ? <Woo.Section component="article">
                                            <Woo.Spinner />
                                        </Woo.Section> : null}
                                        {plan.name === currentPlan ? null : <Button variant="secondary" isSmall={false} disabled={disableButton} onClick={() => UpgradePlan(plan.name)}>Select Plan</Button>}

                                    </div>}

                                {plan.name === currentPlan && (
                                    <div>
                                        {currentPlan === 'Free' ? (
                                            <p>You are on the Free Plan.</p>
                                        ) : (
                                            <p>
                                                You're currently subscribed to the {currentPlan}.
                                                Your plan status is {planStatus}.
                                                {planEndDate && (
                                                    <span> Your subscription ends on {planEndDate}.</span>
                                                )}
                                                {planNext_payment_date && (
                                                    <span> Your next payment is due on {planNext_payment_date}.</span>
                                                )}
                                            </p>
                                        )}
                                    </div>
                                )}


                            </div>
                        ))}
                    </div>
                    <style jsx>{`
        .pricing-page {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          box-sizing: border-box;
        }
        .plans-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 20px;
        }
        .plan-card {
          flex: 1;
          min-width: 250px;
          border: 1px solid #ccc;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        h1, h3 {
          color: #333;
        }
        p {
          color: #666;
        }
        .price {
          font-size: 24px;
          font-weight: bold;
          color: #0070f3;
        }
        ul {
          margin: 10px 0;
          padding-left: 20px;
        }
        li {
          margin-bottom: 5px;
        }
      `}</style>
                    <Button style={{ marginTop: '5%' }} variant="primary" disabled={disableButton} onClick={cancelSubscription} isSmall={false} >Cancel Subscription</Button>
                </div>
                <p style={{ textAlign: 'center' }}>Note: Changes may take up to 3 minutes to appear.</p>
            </div>
        </div>
    );
}

