import React, { useEffect, useRef, useState } from 'react';
import { pricingTiers } from '../constants';
import { Button } from './Button';
import { CheckIcon, LoadingSpinnerIcon } from './Icons';

// A dedicated component for the checkout logic
interface CheckoutButtonProps {
    onPaymentSuccess: () => void;
    tierName: string;
    price: string;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({ onPaymentSuccess, tierName, price }) => {
    const checkoutRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // Use a ref for the callback to ensure that the `useEffect` hook below
    // does not need to be re-run if the parent component re-renders.
    const onPaymentSuccessRef = useRef(onPaymentSuccess);
    onPaymentSuccessRef.current = onPaymentSuccess;

    useEffect(() => {
        // This effect should only run ONCE when the component mounts.
        // The empty dependency array `[]` at the end ensures this.
        if (!checkoutRef.current || checkoutRef.current.children.length > 0) {
            // If the container div isn't available, or has already been populated,
            // don't do anything. This prevents re-initializing on re-renders.
            setIsLoading(false);
            return;
        }

        // Use a local variable to hold the button instance.
        // The cleanup function (returned at the end) will have access to this
        // variable through a closure, ensuring it cleans up the correct instance.
        let buttons: any = null;

        if ((window as any).paypal) {
            try {
                buttons = (window as any).paypal.Buttons({
                    style: {
                        layout: 'vertical',
                        color: 'gold',
                        shape: 'rect',
                        label: 'checkout',
                        tagline: false,
                        height: 48,
                    },
                    createOrder: (data: any, actions: any) => {
                        return actions.order.create({
                            purchase_units: [{
                                description: `KDC Render ${tierName} Subscription (Yearly)`,
                                amount: {
                                    currency_code: 'USD',
                                    value: price
                                }
                            }]
                        });
                    },
                    onApprove: async (data: any, actions: any) => {
                        const order = await actions.order.capture();
                        console.log(`Payment successful for ${tierName}. Order details:`, order);
                        // Use the ref to call the latest version of the callback from the parent.
                        onPaymentSuccessRef.current();
                    },
                    onError: (err: any) => {
                        console.error('PayPal Checkout onError', err);
                        setError('An error occurred during payment. Please try again.');
                    },
                    onRender: () => setIsLoading(false),
                });
                
                buttons.render(checkoutRef.current).catch((err: any) => {
                    console.error("PayPal button render failed", err);
                    setError("Could not display payment options.");
                    setIsLoading(false);
                });

            } catch (err) {
                 console.error("Failed to initialize PayPal buttons", err);
                 setError("Could not load payment options.");
                 setIsLoading(false);
            }
        } else {
             setError("Payment service is unavailable.");
             setIsLoading(false);
        }

        // This cleanup function is critical. It runs when the component is unmounted.
        // After a successful payment, the parent component's state changes, and this
        // button component is removed from the screen (unmounted). This function
        // tells the PayPal SDK to safely shut down the button before that happens.
        return () => {
            if (buttons && typeof buttons.close === 'function') {
                buttons.close().catch((err: any) => {
                    // This cleanup is best-effort. Log errors if they occur.
                    console.error('Failed to close PayPal Buttons:', err);
                });
            }
        };
    }, [tierName, price]); // Re-run effect if tier/price changes.
    
    return (
        <div className="relative min-h-[48px]">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-md">
                    <LoadingSpinnerIcon className="w-6 h-6 animate-spin text-gold" />
                </div>
            )}
            <div ref={checkoutRef} className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity'} />
            {error && <p className="text-red-400 text-xs text-center mt-2">{error}</p>}
        </div>
    );
};


interface PricingProps {
  isAdmin: boolean;
  isPro: boolean;
  onUpgradeToPro: () => void;
  onGetStartedClick: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ isAdmin, isPro, onUpgradeToPro, onGetStartedClick }) => {
  
  const handleGenericPaymentSuccess = (tierName: string) => {
    alert(`Payment successful! You are now subscribed to the ${tierName} plan.`);
    // In a real application, this would trigger a state update in the App.tsx
  };
  
  return (
    <section className="py-20 bg-gray-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Accounts & Access</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Choose a plan that scales with your creative ambitions.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`border rounded-lg p-8 flex flex-col h-full ${
                tier.isFeatured ? 'border-gold bg-gray-900/50 lg:scale-105' : 'border-white/20 bg-gray-900/20'
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-white/70 text-sm mb-6 flex-grow min-h-[4rem]">{tier.description}</p>
              
              <div className="my-6 text-center">
                {tier.priceMonthly === 0 ? (
                    <span className="text-5xl font-extrabold">Free</span>
                ) : (
                    <>
                        <span className="text-5xl font-extrabold">${tier.priceMonthly}</span>
                        <span className="text-white/70">/month</span>
                        <p className="text-sm text-white/50 mt-1">Billed yearly at ${tier.priceMonthly * 12}</p>
                    </>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckIcon className={`h-6 w-6 mr-2 flex-shrink-0 ${tier.isFeatured ? 'text-gold' : 'text-white/70'}`} />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                {(() => {
                  if (isAdmin) {
                    return <Button variant={tier.isFeatured ? 'primary' : 'secondary'} className="w-full" disabled>Access Granted</Button>;
                  }
                  
                  if (tier.priceMonthly === 0) {
                    return <Button variant={tier.isFeatured ? 'primary' : 'secondary'} className="w-full" onClick={onGetStartedClick}>{tier.cta}</Button>;
                  }

                  if (tier.name === 'Pro' && isPro) {
                      return <Button variant="primary" className="w-full" disabled>Current Plan</Button>;
                  }

                  const paymentHandler = tier.name === 'Pro' ? onUpgradeToPro : () => handleGenericPaymentSuccess(tier.name);
                  
                  return <CheckoutButton 
                            onPaymentSuccess={paymentHandler} 
                            tierName={tier.name} 
                            price={(tier.priceMonthly * 12).toFixed(2)} 
                         />;
                })()}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-gold">Start your first render — Free</h3>
        </div>
      </div>
    </section>
  );
};