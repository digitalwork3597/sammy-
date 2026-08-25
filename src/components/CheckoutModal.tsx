import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Lock, CreditCard, Landmark, Gift, QrCode, ArrowRight, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  onClearCart: () => void;
}

// Custom vector icons for payment platforms
const PhonePeIcon: React.FC = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none">
    <rect width="32" height="32" rx="7" fill="#5F259F" />
    <path d="M20.5 8.5H15.5C12.5 8.5 10 11 10 14V23.5H13.5V19.5H16.5C19.5 19.5 22 17 22 14V10C22 9.2 21.3 8.5 20.5 8.5ZM18.5 14.5C18.5 15.6 17.6 16.5 16.5 16.5H13.5V11.5H18.5V14.5Z" fill="white" />
    <path d="M19.5 23.5L14 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const PaytmIcon: React.FC = () => (
  <div className="w-5 h-5 shrink-0 bg-[#002E6E] rounded-[6px] flex items-center justify-center font-bold text-[8.5px] leading-none tracking-tighter">
    <span className="text-white">Pay</span>
    <span className="text-[#00B9F1]">tm</span>
  </div>
);

const GPayIcon: React.FC = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
  </svg>
);

const BhimUpiIcon: React.FC = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none">
    <rect width="32" height="32" rx="7" fill="#0F172A" stroke="#334155" strokeWidth="1" />
    <path d="M8 8L16 16L8 24H12.5L20.5 16L12.5 8H8Z" fill="#059669" />
    <path d="M15 8L23 16L15 24H19.5L27.5 16L19.5 8H15Z" fill="#EA580C" />
  </svg>
);

type PaymentType = 'phonepe' | 'paytm' | 'gpay' | 'bhim' | 'card' | 'netbanking';

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [paymentMethod, setPaymentMethod] = useState<PaymentType>('phonepe');
  const [upiId, setUpiId] = useState('harrison.vance@ybl');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [showQrCode, setShowQrCode] = useState(false);
  const [includeGiftWrap, setIncludeGiftWrap] = useState(true);

  const [cardData, setCardData] = useState({
    number: '4532 8901 2345 8892',
    expiry: '08/28',
    cvv: '482',
    name: 'Lord Harrison Vance',
  });

  const [formData, setFormData] = useState({
    name: 'Lord Harrison Vance',
    email: 'harrison.vance@luxury.org',
    phone: '+91 98765 43210',
    address: '740 Park Avenue, Apt 12A',
    city: 'Mumbai',
    country: 'India',
    postalCode: '400001',
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.watch.price * item.quantity, 0);
  const grandTotal = Math.max(0, subtotal - discountAmount);
  const orderNumber = `CX-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleSelectPaymentMethod = (method: PaymentType) => {
    setPaymentMethod(method);
    setShowQrCode(false);
    if (method === 'phonepe') setUpiId('harrison.vance@ybl');
    else if (method === 'paytm') setUpiId('harrison.vance@paytm');
    else if (method === 'gpay') setUpiId('harrison.vance@okaxis');
    else if (method === 'bhim') setUpiId('harrison.vance@upi');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    onClearCart();
  };

  const getMethodTitle = () => {
    switch (paymentMethod) {
      case 'phonepe': return 'PhonePe';
      case 'paytm': return 'Paytm';
      case 'gpay': return 'Google Pay';
      case 'bhim': return 'BHIM UPI';
      case 'card': return 'Credit / Debit Card';
      case 'netbanking': return 'Net Banking';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col text-left">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-neutral-950">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif font-bold text-white text-lg">
              {step === 'form' ? 'ChronoX VIP Escrow Checkout' : 'Order Confirmed'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          
          {step === 'form' ? (
            <form onSubmit={handleSubmitOrder} className="grid md:grid-cols-12 gap-8">
              
              {/* Left Column: Client & Payment Details */}
              <div className="md:col-span-7 space-y-6">
                
                {/* Contact Information */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">
                    Client Escrow Details
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-neutral-400 mb-1">Full Legal Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-neutral-400 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-neutral-400 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-neutral-400 mb-1">Insured Shipping Address</label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-neutral-950 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Selection Section */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">
                    Select Payment Method
                  </h4>

                  {/* UPI & Digital Wallets Category */}
                  <div className="mb-4">
                    <span className="text-[11px] font-medium text-neutral-400 block mb-2">
                      Popular Online Platforms (UPI)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      
                      {/* PhonePe */}
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('phonepe')}
                        className={`p-3 rounded-xl border text-left text-xs flex flex-col justify-between gap-2 transition-all ${
                          paymentMethod === 'phonepe'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <PhonePeIcon />
                          {paymentMethod === 'phonepe' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </div>
                        <span className="text-[11px] leading-tight font-medium">PhonePe</span>
                      </button>

                      {/* Paytm */}
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('paytm')}
                        className={`p-3 rounded-xl border text-left text-xs flex flex-col justify-between gap-2 transition-all ${
                          paymentMethod === 'paytm'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <PaytmIcon />
                          {paymentMethod === 'paytm' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </div>
                        <span className="text-[11px] leading-tight font-medium">Paytm</span>
                      </button>

                      {/* Google Pay */}
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('gpay')}
                        className={`p-3 rounded-xl border text-left text-xs flex flex-col justify-between gap-2 transition-all ${
                          paymentMethod === 'gpay'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <GPayIcon />
                          {paymentMethod === 'gpay' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </div>
                        <span className="text-[11px] leading-tight font-medium">Google Pay</span>
                      </button>

                      {/* BHIM UPI */}
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('bhim')}
                        className={`p-3 rounded-xl border text-left text-xs flex flex-col justify-between gap-2 transition-all ${
                          paymentMethod === 'bhim'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <BhimUpiIcon />
                          {paymentMethod === 'bhim' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                        </div>
                        <span className="text-[11px] leading-tight font-medium">BHIM UPI</span>
                      </button>

                    </div>
                  </div>

                  {/* Cards & Banking Category */}
                  <div>
                    <span className="text-[11px] font-medium text-neutral-400 block mb-2">
                      Cards & Net Banking
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('card')}
                        className={`p-3 rounded-xl border text-left text-xs flex items-center justify-between gap-2 transition-all ${
                          paymentMethod === 'card'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
                          <span className="text-[11px] font-medium">Credit / Debit Card</span>
                        </div>
                        {paymentMethod === 'card' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectPaymentMethod('netbanking')}
                        className={`p-3 rounded-xl border text-left text-xs flex items-center justify-between gap-2 transition-all ${
                          paymentMethod === 'netbanking'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-white/10 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Landmark className="w-4 h-4 text-amber-400 shrink-0" />
                          <span className="text-[11px] font-medium">Net Banking</span>
                        </div>
                        {paymentMethod === 'netbanking' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Dynamic Form for Selected Payment Method */}
                  <div className="mt-4 bg-neutral-950 p-4 rounded-xl border border-white/10 space-y-3">
                    
                    {/* UPI Platform Controls (PhonePe, Paytm, Google Pay, BHIM UPI) */}
                    {['phonepe', 'paytm', 'gpay', 'bhim'].includes(paymentMethod) && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {paymentMethod === 'phonepe' && <PhonePeIcon />}
                            {paymentMethod === 'paytm' && <PaytmIcon />}
                            {paymentMethod === 'gpay' && <GPayIcon />}
                            {paymentMethod === 'bhim' && <BhimUpiIcon />}
                            <span className="text-xs font-semibold text-white">
                              {getMethodTitle()} Escrow Transfer
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowQrCode(!showQrCode)}
                            className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 font-medium"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>{showQrCode ? 'Hide QR Code' : 'Scan QR Code'}</span>
                          </button>
                        </div>

                        {showQrCode ? (
                          <div className="p-4 bg-neutral-900 rounded-xl border border-amber-500/30 text-center space-y-2 animate-in fade-in">
                            <div className="w-32 h-32 bg-white rounded-lg mx-auto p-2 flex items-center justify-center shadow-md">
                              {/* Generated Mock QR Code */}
                              <div className="w-full h-full border-2 border-dashed border-black rounded flex flex-col items-center justify-center p-1 bg-white">
                                <QrCode className="w-16 h-16 text-black" />
                                <span className="text-[8px] font-mono text-black font-bold tracking-tight">TURADO LUXURY</span>
                              </div>
                            </div>
                            <p className="text-[11px] text-neutral-300 font-medium">
                              Scan using <strong className="text-amber-400">{getMethodTitle()}</strong> app to authorize ₹{grandTotal.toLocaleString('en-IN')}
                            </p>
                            <span className="text-[10px] text-neutral-500 block">Session valid for 10:00 minutes</span>
                          </div>
                        ) : (
                          <div>
                            <label className="block text-neutral-400 text-[11px] mb-1">
                              Enter {getMethodTitle()} UPI ID or Registered Mobile
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                required
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                placeholder={
                                  paymentMethod === 'phonepe' ? 'username@ybl or mobile' :
                                  paymentMethod === 'paytm' ? 'username@paytm' :
                                  paymentMethod === 'gpay' ? 'username@okaxis' : 'vpa@upi'
                                }
                                className="w-full bg-neutral-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                              />
                            </div>

                            {/* Quick Handle Suffix Chips */}
                            <div className="flex items-center gap-1.5 mt-2 overflow-x-auto pb-1">
                              <span className="text-[10px] text-neutral-500">Quick Suffix:</span>
                              {(paymentMethod === 'phonepe' ? ['@ybl', '@ibl', '@axl'] :
                                paymentMethod === 'paytm' ? ['@paytm', '@ptaxis', '@ptyes'] :
                                paymentMethod === 'gpay' ? ['@okaxis', '@okhdfcbank', '@okicici', '@oksbi'] :
                                ['@upi', '@bhim', '@postbank']
                              ).map((handle) => (
                                <button
                                  key={handle}
                                  type="button"
                                  onClick={() => {
                                    const base = upiId.split('@')[0] || 'harrison.vance';
                                    setUpiId(base + handle);
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-amber-400/20 text-neutral-300 hover:text-amber-400 text-[10px] font-mono transition-colors border border-white/5"
                                >
                                  {handle}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        <p className="text-[10px] text-neutral-400 font-light leading-snug">
                          ⚡ Instant Verification: A secure payment request will be sent to your {getMethodTitle()} app.
                        </p>
                      </div>
                    )}

                    {/* Credit Card Input Form */}
                    {paymentMethod === 'card' && (
                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-neutral-400 text-[11px] mb-1">Card Number</label>
                          <input
                            type="text"
                            required
                            value={cardData.number}
                            onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                            className="w-full bg-neutral-900 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400 font-mono"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-neutral-400 text-[11px] mb-1">Expiry Date</label>
                            <input
                              type="text"
                              required
                              value={cardData.expiry}
                              onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                              className="w-full bg-neutral-900 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400 font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-400 text-[11px] mb-1">CVV / CVC</label>
                            <input
                              type="password"
                              maxLength={4}
                              required
                              value={cardData.cvv}
                              onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                              className="w-full bg-neutral-900 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400 font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Net Banking Select */}
                    {paymentMethod === 'netbanking' && (
                      <div className="space-y-2 text-xs">
                        <label className="block text-neutral-400 text-[11px]">Select Your Authorized Bank</label>
                        <select
                          value={selectedBank}
                          onChange={(e) => setSelectedBank(e.target.value)}
                          className="w-full bg-neutral-900 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                        >
                          <option value="HDFC Bank">HDFC Bank</option>
                          <option value="ICICI Bank">ICICI Bank</option>
                          <option value="State Bank of India">State Bank of India (SBI)</option>
                          <option value="Axis Bank">Axis Bank</option>
                          <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                          <option value="Punjab National Bank">Punjab National Bank</option>
                          <option value="Bank of Baroda">Bank of Baroda</option>
                        </select>
                        <span className="text-[10px] text-neutral-400 block pt-1">
                          🔒 You will be redirected securely to {selectedBank}&apos;s NetBanking portal.
                        </span>
                      </div>
                    )}

                  </div>
                </div>

                {/* Gift Wrap Toggle */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-white font-semibold block">Mahogany Gift Presentation Box</span>
                      <span className="text-neutral-400 text-[10px]">Hand-lacquered wooden case & certificate</span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeGiftWrap}
                    onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                    className="accent-amber-400 w-4 h-4"
                  />
                </div>

              </div>

              {/* Right Column: Order Summary */}
              <div className="md:col-span-5 bg-neutral-950 p-6 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
                
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">
                    Order Summary
                  </h4>

                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {cartItems.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="truncate max-w-[160px]">
                          <span className="text-white font-medium block truncate">{item.watch.name}</span>
                          <span className="text-neutral-500 text-[10px]">Qty: {item.quantity}</span>
                        </div>
                        <span className="text-amber-400 font-semibold font-mono">
                          ₹{(item.watch.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-3 mt-4 space-y-1.5 text-xs text-neutral-300">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount</span>
                        <span className="font-mono">-₹{discountAmount.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-neutral-400">
                      <span>Insured Courier</span>
                      <span className="text-amber-400">Complimentary</span>
                    </div>

                    <div className="flex justify-between text-base font-serif font-bold text-white pt-2 border-t border-white/10">
                      <span>Grand Total</span>
                      <span className="text-amber-400 font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 text-neutral-950 font-extrabold uppercase tracking-wider text-xs shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  id="submit-order-btn"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    Pay ₹{grandTotal.toLocaleString('en-IN')} via {getMethodTitle()}
                  </span>
                </button>

              </div>

            </form>
          ) : (
            /* Order Success Screen */
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300 max-w-lg mx-auto">
              
              <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-500/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs text-amber-400 uppercase tracking-widest font-bold block mb-1">
                  Escrow Reserved • Receipt #{orderNumber}
                </span>
                <h2 className="text-3xl font-serif font-bold text-white">
                  Thank You, {formData.name}
                </h2>
                <p className="text-neutral-300 text-xs font-light mt-2 leading-relaxed">
                  Your luxury timepiece order has been secured. A TURADO Private Concierge will contact you at <span className="text-amber-300 font-medium">{formData.phone}</span> to finalize courier dispatch details.
                </p>
              </div>

              <div className="bg-neutral-950 p-4 rounded-2xl border border-white/10 text-xs text-neutral-300 space-y-2.5 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Payment Platform:</span>
                  <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                    {paymentMethod === 'phonepe' && <PhonePeIcon />}
                    {paymentMethod === 'paytm' && <PaytmIcon />}
                    {paymentMethod === 'gpay' && <GPayIcon />}
                    {paymentMethod === 'bhim' && <BhimUpiIcon />}
                    {paymentMethod === 'card' && <CreditCard className="w-4 h-4 text-amber-400" />}
                    {paymentMethod === 'netbanking' && <Landmark className="w-4 h-4 text-amber-400" />}
                    <span>{getMethodTitle()}</span>
                    {(['phonepe', 'paytm', 'gpay', 'bhim'].includes(paymentMethod)) && (
                      <span className="text-neutral-400 font-mono text-[11px]">({upiId})</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery Address:</span>
                  <span className="text-white font-medium">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Total Paid:</span>
                  <span className="text-amber-400 font-bold font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Escrow Security:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 256-Bit SSL Verified
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-neutral-950 font-bold uppercase tracking-wider text-xs hover:brightness-110"
              >
                Return to TURADO Home
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

