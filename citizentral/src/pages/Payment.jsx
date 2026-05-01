import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProcess } from '../hooks/useProcess';
import CitizenLayout from '../layouts/CitizenLayout';

export default function Payment() {
  const navigate = useNavigate();
  const { activeRequest, createPayment, completeRequest } = useProcess();
  
  const [method, setMethod] = useState('');
  const [processing, setProcessing] = useState(false);

  const reqId = activeRequest?.id || "—";
  const serviceName = activeRequest?.service || "Service Request";

  // Use the real service fee from the database (stored when startServiceRequest was called)
  const baseFee = parseFloat(activeRequest?.fee || activeRequest?.service_type?.fee || 0);
  const processingFee = 25.00;

  let convenienceFee = 0;
  if (method === 'card') convenienceFee = 15.00;
  else if (method === 'gcash' || method === 'maya') convenienceFee = 5.00;
  else if (method === 'qr') convenienceFee = 0;

  const total = baseFee + processingFee + convenienceFee;

  const handlePay = async () => {
    if (!method) {
      alert("Please select a payment method before authorizing the payment.");
      return;
    }

    setProcessing(true);

    // Create the payment record in the database (ERD: payment_records table)
    const paymentResult = await createPayment(method, total);

    if (paymentResult?.success) {
      await completeRequest();
      navigate('/completion');
    } else {
      alert(paymentResult?.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <CitizenLayout>
      <div className="max-w-[1440px] mx-auto">
        {/* Header Section */}
        <header className="mb-16">
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em]">Application {reqId}</span>
          </div>
          <h1 className="text-5xl font-black text-on-surface tracking-tighter">Secure Checkout</h1>
          <p className="text-on-surface-variant max-w-2xl text-lg mt-4 leading-relaxed">
            Choose your preferred digital payment method to complete the transaction for your civic documents.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Payment Methods */}
          <div className="md:col-span-8 space-y-12">
            
            {/* E-Wallets */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-8 bg-secondary rounded-full"></div>
                <h2 className="text-2xl font-bold text-on-surface">E-Wallets</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* GCash */}
                <label className="group relative flex items-center p-6 bg-surface-container-low border-2 border-transparent hover:border-primary-container rounded-xl shadow-sm cursor-pointer transition-all active:scale-95">
                  <input className="hidden peer" name="payment_method" type="radio" value="gcash" onChange={(e) => setMethod(e.target.value)} />
                  <div className="peer-checked:bg-primary/5 absolute inset-0 rounded-xl border-2 peer-checked:border-primary pointer-events-none"></div>
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-14 h-14 bg-blue-900/40 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-blue-400 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface mb-0.5">GCash</p>
                      <p className="text-[11px] text-on-surface-variant font-medium">+₱5.00 convenience fee</p>
                    </div>
                    <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                </label>
                
                {/* Maya */}
                <label className="group relative flex items-center p-6 bg-surface-container-low border-2 border-transparent hover:border-primary-container rounded-xl shadow-sm cursor-pointer transition-all active:scale-95">
                  <input className="hidden peer" name="payment_method" type="radio" value="maya" onChange={(e) => setMethod(e.target.value)} />
                  <div className="peer-checked:bg-primary/5 absolute inset-0 rounded-xl border-2 peer-checked:border-primary pointer-events-none"></div>
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-14 h-14 bg-emerald-900/40 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-emerald-400 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smartphone</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface mb-0.5">Maya</p>
                      <p className="text-[11px] text-on-surface-variant font-medium">+₱5.00 convenience fee</p>
                    </div>
                    <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                </label>
              </div>
            </section>

            {/* Cards & QR */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-8 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-bold text-on-surface">Cards & QR</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Credit/Debit Card */}
                <label className="group relative flex items-center p-6 bg-surface-container-low border-2 border-transparent hover:border-primary-container rounded-xl shadow-sm cursor-pointer transition-all active:scale-95">
                  <input className="hidden peer" name="payment_method" type="radio" value="card" onChange={(e) => setMethod(e.target.value)} />
                  <div className="peer-checked:bg-primary/5 absolute inset-0 rounded-xl border-2 peer-checked:border-primary pointer-events-none"></div>
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>credit_card</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface mb-0.5">Credit / Debit Card</p>
                      <p className="text-[11px] text-on-surface-variant font-medium">+₱15.00 network fee</p>
                    </div>
                    <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                </label>
                
                {/* QR Ph */}
                <label className="group relative flex items-center p-6 bg-surface-container-low border-2 border-transparent hover:border-primary-container rounded-xl shadow-sm cursor-pointer transition-all active:scale-95">
                  <input className="hidden peer" name="payment_method" type="radio" value="qr" onChange={(e) => setMethod(e.target.value)} />
                  <div className="peer-checked:bg-primary/5 absolute inset-0 rounded-xl border-2 peer-checked:border-primary pointer-events-none"></div>
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-14 h-14 bg-red-900/10 dark:bg-red-900/40 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-error text-3xl">qr_code_2</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface mb-0.5">QR Ph</p>
                      <p className="text-secondary text-[11px] font-bold uppercase tracking-widest">No Fee</p>
                    </div>
                    <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                </label>
              </div>
            </section>

          </div>

          {/* Right Column: Order Summary */}
          <aside className="md:col-span-4 sticky top-28">
            <div className="bg-surface-container-lowest rounded-2xl shadow-xl p-8 border border-outline-variant/10">
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-[0.2em] text-on-surface-variant font-black mb-6">Payment Summary</h3>
                
                {/* Transaction Item */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-surface-container-highest p-3 rounded-lg">
                    <span className="material-symbols-outlined text-primary">description</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface leading-tight">{serviceName}</p>
                    <p className="text-xs text-on-surface-variant">Reference: {reqId}</p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-outline-variant/20 pt-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Service Fee</span>
                    <span className="text-on-surface font-medium">₱{baseFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">System Processing</span>
                    <span className="text-on-surface font-medium">₱{processingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant flex items-center gap-2">
                       Convenience Fee
                       {!method && <span className="material-symbols-outlined text-[14px] text-outline cursor-help" title="Select a payment method to calculate">info</span>}
                    </span>
                    <span className={`font-bold ${method && convenienceFee === 0 ? 'text-secondary' : 'text-on-surface'}`}>
                      {method ? (convenienceFee === 0 ? 'FREE' : `₱${convenienceFee.toFixed(2)}`) : '--'}
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t-4 border-double border-outline-variant/30 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Total Payable</span>
                    <p className="text-3xl font-black text-primary tracking-tighter">₱{total.toFixed(2)}</p>
                  </div>
                  <div className="text-right pb-1">
                    <span className="text-[10px] text-on-surface-variant italic">VAT Inclusive</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handlePay}
                  disabled={processing}
                  className={`w-full py-4 rounded-xl font-bold tracking-tight transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer 
                    ${processing ? 'bg-surface-container-high text-on-surface-variant opacity-70 cursor-wait' : method ? 'bg-primary text-on-primary hover:brightness-110 active:scale-95' : 'bg-surface-container-high text-on-surface-variant opacity-70 cursor-not-allowed hover:bg-surface-container-high'}`}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{processing ? 'sync' : 'lock'}</span>
                  {processing ? 'Processing Payment...' : method ? `Authorize ₱${total.toFixed(2)}` : 'Select Payment Method'}
                </button>
                <div className="flex items-center justify-center gap-2 opacity-50 mt-4">
                  <span className="material-symbols-outlined text-sm">verified_user</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold">256-bit SSL Encrypted</span>
                </div>
              </div>
            </div>
          </aside>
          
        </div>
      </div>
    </CitizenLayout>
  );
}
