import React, { useState } from 'react';
import { 
  ShoppingCart, Truck, CreditCard, ChevronRight, 
  CheckCircle, ArrowLeft, ShieldCheck, Lock, Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useNavigate } from 'react-router-dom';
import { useToastStore } from '../store/useToastStore';

const steps = [
  { id: 1, label: "Cart Review", icon: ShoppingCart },
  { id: 2, label: "Shipping", icon: Truck },
  { id: 3, label: "Payment", icon: CreditCard },
];

const Checkout: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToastStore();

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
    else handlePlaceOrder();
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0066FF', '#00C48C', '#FF6B35']
      });
      addToast("Order placed successfully!", "success");
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-8"
        >
          <CheckCircle className="w-12 h-12" />
        </motion.div>
        <h1 className="text-4xl font-bold text-dark mb-4">Order Confirmed!</h1>
        <p className="text-text-muted text-lg max-w-md mb-8">
          Thank you for your purchase. Your order #5021 has been placed and is being processed.
        </p>
        <div className="flex gap-4">
          <button onClick={() => navigate('/dashboard')} className="btn-primary">Return to Dashboard</button>
          <button onClick={() => navigate('/orders')} className="px-6 py-2 border border-border rounded-lg font-semibold hover:bg-background transition-all">View Orders</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-12 mb-12">
        {steps.map((step, i) => (
          <div key={step.id} className="flex items-center gap-4 relative">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all ${
              currentStep === step.id ? "bg-primary border-primary text-white" :
              currentStep > step.id ? "bg-secondary border-secondary text-white" :
              "bg-white border-border text-muted"
            }`}>
              {currentStep > step.id ? <CheckCircle className="w-6 h-6" /> : step.id}
            </div>
            <div className="flex flex-col">
              <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= step.id ? "text-dark" : "text-muted"}`}>Step {step.id}</span>
              <span className={`text-sm font-semibold ${currentStep >= step.id ? "text-primary" : "text-muted"}`}>{step.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`absolute -right-10 top-5 w-8 h-[2px] ${currentStep > step.id ? "bg-secondary" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card-premium p-8"
              >
                <h2 className="text-2xl font-bold text-dark mb-8">Review your cart</h2>
                <div className="space-y-6">
                  {[
                    { name: "Quantum Server Rack v2", type: "Hardware", price: 2499, qty: 1 },
                    { name: "Nexus Cloud Enterprise", type: "Software", price: 599, qty: 3 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 p-4 bg-background/50 rounded-xl border border-border">
                      <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border border-border">
                        <ShoppingCart className="w-8 h-8 text-primary/40" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-dark">{item.name}</h3>
                        <p className="text-sm text-text-muted">{item.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-dark">${item.price}</p>
                        <p className="text-xs text-text-muted">Qty: {item.qty}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card-premium p-8"
              >
                <h2 className="text-2xl font-bold text-dark mb-8">Shipping Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2">
                    <label className="text-sm font-semibold text-dark">Full Name</label>
                    <input type="text" className="input-premium" defaultValue="Alice Johnson" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <label className="text-sm font-semibold text-dark">Street Address</label>
                    <input type="text" className="input-premium" placeholder="123 Business Way" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">City</label>
                    <input type="text" className="input-premium" placeholder="San Francisco" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Postal Code</label>
                    <input type="text" className="input-premium" placeholder="94107" />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card-premium p-8"
              >
                <h2 className="text-2xl font-bold text-dark mb-8">Payment Method</h2>
                
                {/* Animated Card UI */}
                <div className="flex justify-center mb-12">
                  <motion.div 
                    animate={{ rotateY: cardFlipped ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-full max-w-[350px] aspect-[1.58/1] relative preserve-3d cursor-pointer"
                    onClick={() => setCardFlipped(!cardFlipped)}
                  >
                    {/* Front */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-6 text-white shadow-2xl backface-hidden">
                      <div className="flex justify-between items-start mb-12">
                        <div className="w-12 h-10 bg-white/20 rounded-md" />
                        <CreditCard className="w-10 h-10 opacity-50" />
                      </div>
                      <div className="text-xl tracking-[0.2em] font-mono mb-6">4242 4242 4242 4242</div>
                      <div className="flex justify-between">
                        <div>
                          <p className="text-[10px] uppercase opacity-50">Card Holder</p>
                          <p className="font-semibold tracking-wide">ALICE JOHNSON</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase opacity-50">Expires</p>
                          <p className="font-semibold">12/28</p>
                        </div>
                      </div>
                    </div>
                    {/* Back */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-primary rounded-2xl overflow-hidden shadow-2xl backface-hidden rotate-y-180">
                      <div className="h-10 bg-black/80 w-full mt-6" />
                      <div className="px-6 mt-4">
                        <div className="h-8 bg-white/20 rounded flex items-center justify-end px-3">
                          <span className="text-white font-mono font-bold tracking-widest italic">123</span>
                        </div>
                        <p className="text-[8px] text-white/40 mt-4 leading-relaxed">
                          This is a demo card for testing purposes only. Authorized signatures are required for use. Nexus Enterprise SaaS System.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Card Number</label>
                    <input type="text" className="input-premium font-mono" placeholder="4242 4242 4242 4242" onFocus={() => setCardFlipped(false)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-dark">Expiry Date</label>
                      <input type="text" className="input-premium" placeholder="MM/YY" onFocus={() => setCardFlipped(false)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-dark">CVV</label>
                      <input type="text" className="input-premium" placeholder="123" onFocus={() => setCardFlipped(true)} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between items-center">
            <button 
              onClick={handleBack}
              disabled={currentStep === 1 || isProcessing}
              className="flex items-center gap-2 px-6 py-2 font-semibold text-text-muted hover:text-dark disabled:opacity-0 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button 
              onClick={handleNext}
              disabled={isProcessing}
              className="btn-primary min-w-[200px] flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Authorizing...
                </>
              ) : currentStep === 3 ? (
                "Place Secure Order"
              ) : (
                <>
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          <div className="card-premium p-6">
            <h3 className="text-lg font-bold text-dark mb-6">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Hardware Total</span>
                <span className="font-semibold text-dark">$2,499.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Software Licenses</span>
                <span className="font-semibold text-dark">$1,797.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Shipping</span>
                <span className="text-secondary font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Tax (8.5%)</span>
                <span className="font-semibold text-dark">$365.16</span>
              </div>
              <div className="h-px bg-border my-2" />
              <div className="flex justify-between text-xl">
                <span className="font-bold text-dark">Total</span>
                <span className="font-bold text-primary">$4,661.16</span>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-xs text-text-muted bg-background p-3 rounded-lg border border-border">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>Encrypted payment processing via Nexus Secure</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-text-muted bg-background p-3 rounded-lg border border-border">
                <Lock className="w-5 h-5 text-primary" />
                <span>Compliant with PCI-DSS v4.0 standards</span>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-primary shrink-0" />
              <p className="text-xs text-text-muted leading-relaxed">
                <span className="font-bold text-primary">Limited Time Offer:</span> You've unlocked free hardware installation services for being a Gold tier customer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
