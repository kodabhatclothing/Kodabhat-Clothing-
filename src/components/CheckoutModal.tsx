import React, { useState } from 'react';
import { CartItem, ShippingAddress, Order } from '../types';
import { PhonePeQRCode } from './PhonePeQRCode';
import { 
  X, Check, ShieldCheck, Truck, Lock, ArrowRight, Banknote, 
  CreditCard, Smartphone, Flame, MapPin, MessageCircle, Mail,
  QrCode, Copy, ExternalLink, RefreshCw
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  couponCode: string;
  couponDiscount: number;
  onOrderPlaced: (order: Order) => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  couponCode,
  couponDiscount,
  onOrderPlaced,
  onClearCart,
}) => {
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    pincode: '',
    addressLine: '',
    city: '',
    state: 'Chhattisgarh',
    landmark: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card'>('cod');
  const [upiRefNumber, setUpiRefNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<Order | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  if (!isOpen) return null;

  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const rawSubtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const comboPairs = Math.floor(totalItemCount / 2);
  const comboDiscount = comboPairs * 199;
  const subtotalAfterCombo = rawSubtotal - comboDiscount;
  const finalTotal = Math.max(0, subtotalAfterCombo - couponDiscount);

  const indianStates = [
    'Chhattisgarh', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Telangana', 
    'Uttar Pradesh', 'Gujarat', 'West Bengal', 'Rajasthan', 'Haryana', 
    'Punjab', 'Kerala', 'Madhya Pradesh', 'Bihar', 'Assam', 'Goa', 'Odisha', 'Jharkhand'
  ];

  const upiId = '9926107490@upi';
  const upiPayLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=Kodabhat%20Clothing&am=${finalTotal}&cu=INR&tn=Kodabhat%20Order`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiPayLink)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.pincode || !formData.addressLine || !formData.city) {
      alert('Kripya apna poora delivery address fill karein.');
      return;
    }

    if (formData.phone.length < 10) {
      alert('Kripya valid 10-digit mobile number dalein.');
      return;
    }

    setIsSubmitting(true);

    const orderId = 'KC-' + Math.floor(100000 + Math.random() * 900000);
    const trackingNo = 'DEL' + Math.floor(100000000 + Math.random() * 900000000);

    const d = new Date();
    d.setDate(d.getDate() + 3);
    const estDate = d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

    const newOrder: Order = {
      id: orderId,
      items: [...items],
      subtotal: rawSubtotal,
      comboDiscount: comboDiscount,
      couponDiscount: couponDiscount,
      total: finalTotal,
      paymentMethod: paymentMethod,
      address: { ...formData },
      status: 'Order Placed',
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      estimatedDelivery: estDate,
      trackingNumber: trackingNo,
      carrier: 'Delhivery Express',
    };

    // Format WhatsApp Message Text
    const itemsListText = items.map((it, idx) => 
      `${idx + 1}. *${it.product.name}* (Size: ${it.size}, Qty: ${it.quantity}) - ₹${it.product.price * it.quantity}`
    ).join('\n');

    const paymentText = paymentMethod === 'cod' 
      ? '💵 CASH ON DELIVERY (COD)' 
      : `⚡ PREPAID ONLINE (UPI) ${upiRefNumber ? `[UTR: ${upiRefNumber}]` : ''}`;

    const messageText = `🛍️ *NEW ORDER - KODABHAT CLOTHING*\n` +
      `━━━━━━━━━━━━━━━━━━━━━\n` +
      `🆔 *Order ID:* ${orderId}\n` +
      `📅 *Date:* ${newOrder.createdAt}\n\n` +
      `📦 *ITEMS ORDERED:*\n${itemsListText}\n\n` +
      `💰 *BILLING SUMMARY:*\n` +
      `• Items Subtotal: ₹${rawSubtotal}\n` +
      (comboDiscount > 0 ? `• Buy 2 @ ₹999 Combo Savings: -₹${comboDiscount}\n` : '') +
      (couponDiscount > 0 ? `• Coupon Discount: -₹${couponDiscount}\n` : '') +
      `• Delivery Charge: FREE (₹0)\n` +
      `• *TOTAL AMOUNT: ₹${finalTotal}*\n` +
      `• *Payment Mode:* ${paymentText}\n\n` +
      `📍 *DELIVERY ADDRESS:*\n` +
      `• *Name:* ${formData.fullName}\n` +
      `• *Mobile:* ${formData.phone}\n` +
      (formData.email ? `• *Email:* ${formData.email}\n` : '') +
      `• *Address:* ${formData.addressLine}\n` +
      (formData.landmark ? `• *Landmark:* ${formData.landmark}\n` : '') +
      `• *City:* ${formData.city}\n` +
      `• *State:* ${formData.state}\n` +
      `• *Pincode:* ${formData.pincode}\n` +
      `━━━━━━━━━━━━━━━━━━━━━\n` +
      `✅ Please confirm my order and share dispatch details!`;

    const waLink = `https://wa.me/919926107490?text=${encodeURIComponent(messageText)}`;
    setWhatsappUrl(waLink);

    // Send email notification in background to kodabhatclothing@gmail.com
    try {
      fetch('https://formsubmit.co/ajax/kodabhatclothing@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `🔥 New Order from ${formData.fullName} (₹${finalTotal}) - Order ID ${orderId}`,
          orderId: orderId,
          customerName: formData.fullName,
          mobileNumber: formData.phone,
          customerEmail: formData.email || 'N/A',
          totalAmount: `₹${finalTotal}`,
          paymentMode: paymentText,
          deliveryAddress: `${formData.addressLine}, ${formData.landmark ? formData.landmark + ', ' : ''}${formData.city}, ${formData.state} - ${formData.pincode}`,
          orderedItems: items.map(i => `${i.product.name} | Size: ${i.size} | Qty: ${i.quantity}`).join(' ; '),
          message: messageText,
        }),
      }).catch((err) => console.log('Email dispatch notification background notice:', err));
    } catch {
      // ignore
    }

    setTimeout(() => {
      setOrderConfirmed(newOrder);
      onOrderPlaced(newOrder);
      onClearCart();
      setIsSubmitting(false);

      // Automatically open WhatsApp in new tab with the pre-filled order
      window.open(waLink, '_blank');
    }, 1000);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <h3 className="font-display font-black text-base sm:text-lg uppercase tracking-tight">
              {orderConfirmed ? 'ORDER RECEIVED & DISPATCHING 🎉' : 'KODABHAT CHECKOUT (COD & PREPAID)'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Order Confirmed View */}
        {orderConfirmed ? (
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div className="space-y-1">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-900 uppercase">
                ORDER PLACED SUCCESSFULLY!
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Order ID: <strong className="text-black font-mono">{orderConfirmed.id}</strong> • Order details sent to WhatsApp & Email.
              </p>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-xl p-4 sm:p-5 text-left space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm sm:text-base">
                <MessageCircle className="w-5 h-5 text-emerald-600 fill-emerald-500" />
                <span>Send Order Confirmation on WhatsApp</span>
              </div>
              <p className="text-xs text-emerald-800">
                Aapka order details direct hamare WhatsApp number <strong>+91 99261 07490</strong> aur Email <strong>kodabhatclothing@gmail.com</strong> par bhej diya gaya hai. Agar WhatsApp automatically open nahi hua toh neeche diye button par click karein:
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-4 rounded-lg font-black text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>CLICK TO OPEN WHATSAPP (+91 99261 07490)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Order Details Card */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 sm:p-5 text-left text-xs sm:text-sm space-y-3">
              <div className="flex justify-between border-b border-neutral-200 pb-2">
                <span className="text-neutral-500 font-bold">Delivery Address:</span>
                <span className="font-bold text-neutral-900 text-right max-w-xs truncate">
                  {orderConfirmed.address.fullName}, {orderConfirmed.address.city}, {orderConfirmed.address.state} ({orderConfirmed.address.pincode})
                </span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-2">
                <span className="text-neutral-500 font-bold">Customer Mobile:</span>
                <span className="font-mono font-bold text-neutral-900">{orderConfirmed.address.phone}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-2">
                <span className="text-neutral-500 font-bold">Estimated Delivery:</span>
                <span className="font-black text-neutral-900">🚚 {orderConfirmed.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200 pb-2">
                <span className="text-neutral-500 font-bold">Payment Method:</span>
                <span className="font-bold text-neutral-900 uppercase">
                  {orderConfirmed.paymentMethod === 'cod' ? '💵 Cash on Delivery (COD)' : '⚡ Online Paid (Prepaid UPI)'}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-neutral-900 font-black">Total Payable:</span>
                <span className="text-base font-black text-neutral-900">₹{orderConfirmed.total}</span>
              </div>
            </div>

            {/* Ordered Items Preview */}
            <div className="text-left">
              <div className="text-xs font-black uppercase text-neutral-500 mb-2">
                ORDERED ITEMS:
              </div>
              <div className="space-y-2">
                {orderConfirmed.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 bg-white border border-neutral-200 rounded">
                    <img
                      src={item.product.images.front}
                      alt={item.product.name}
                      className="w-12 h-14 object-cover rounded bg-neutral-100"
                    />
                    <div className="flex-1 min-w-0 text-xs">
                      <div className="font-bold text-neutral-900 truncate uppercase">{item.product.name}</div>
                      <div className="text-neutral-500">Size: {item.size} • Qty: {item.quantity} • 180 GSM</div>
                    </div>
                    <div className="text-xs font-black text-neutral-900">₹{item.product.price * item.quantity}</div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-black hover:bg-neutral-800 text-white py-3.5 rounded-md font-extrabold text-xs uppercase tracking-wider transition-colors"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          /* Checkout Form View */
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
            
            {/* Offer Callout */}
            {comboDiscount > 0 && (
              <div className="bg-amber-400/15 border border-amber-400/50 p-3 rounded-lg flex items-center justify-between text-xs text-amber-950 font-bold">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
                  <span>Combo Offer Active: <strong>BUY 2 @ ₹999</strong> Applied!</span>
                </div>
                <span className="bg-amber-400 text-black px-1.5 py-0.5 rounded font-black text-[10px]">
                  SAVED ₹{comboDiscount}
                </span>
              </div>
            )}

            {/* Shipping Address Inputs */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-black text-neutral-900 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-neutral-700" />
                <span>1. DELIVERY ADDRESS (ALL INDIA FAST DISPATCH)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    Customer Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Apna poora naam likhein"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit phone (e.g. 9926107490)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="apka-email@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="6-digit Pincode (e.g. 495556)"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                  Complete Address (Ghar No / Street / Colony / Ward) *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="House No., Street Name, Area / Mohalla..."
                  value={formData.addressLine}
                  onChange={(e) => setFormData({ ...formData, addressLine: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    Nearby Landmark
                  </label>
                  <input
                    type="text"
                    placeholder="Near Temple / School..."
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Pamgarh / Bilaspur / Raipur"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 uppercase mb-1">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-300 p-2.5 rounded text-xs font-semibold focus:outline-none focus:border-black"
                  >
                    {indianStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3 border-t border-neutral-200 pt-4">
              <div className="flex items-center gap-1.5 text-xs font-black text-neutral-900 uppercase tracking-wider">
                <Banknote className="w-4 h-4 text-neutral-700" />
                <span>2. SELECT PAYMENT METHOD (COD YA PREPAID)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Cash on Delivery (COD) */}
                <label
                  className={`p-3.5 rounded-lg border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    paymentMethod === 'cod'
                      ? 'border-black bg-neutral-50 shadow-xs'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-black"
                      />
                      <span className="font-extrabold text-xs text-neutral-900 uppercase">
                        CASH ON DELIVERY (COD)
                      </span>
                    </div>
                    <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded uppercase">
                      VERIFIED COD
                    </span>
                  </div>
                  <div className="text-[11px] text-neutral-600 pl-6">
                    Deliver hone par cash ya scan karke pay karein. No advance needed.
                  </div>
                </label>

                {/* Prepaid UPI */}
                <label
                  className={`p-3.5 rounded-lg border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    paymentMethod === 'upi'
                      ? 'border-black bg-neutral-50 shadow-xs'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-black"
                      />
                      <span className="font-extrabold text-xs text-neutral-900 uppercase">
                        PREPAID (INSTANT UPI / QR)
                      </span>
                    </div>
                    <span className="text-[10px] bg-black text-amber-400 font-extrabold px-1.5 py-0.5 rounded uppercase">
                      FAST DISPATCH
                    </span>
                  </div>
                  <div className="text-[11px] text-neutral-600 pl-6">
                    GPay, PhonePe, Paytm, QR Scan se turant pay karein.
                  </div>
                </label>
              </div>

              {/* Dynamic Prepaid UPI Details Box with PhonePe QR */}
              {paymentMethod === 'upi' && (
                <div className="space-y-3 animate-in fade-in duration-150">
                  <PhonePeQRCode 
                    amount={finalTotal} 
                    upiId={upiId} 
                    payeeName="Kodabhat Clothing" 
                  />

                  <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                    <label className="block text-[11px] font-bold text-neutral-700 uppercase mb-1">
                      Payment confirmation: UPI Ref / UTR No. (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 423910294821 (Payment karne ke baad UTR number dalein)"
                      value={upiRefNumber}
                      onChange={(e) => setUpiRefNumber(e.target.value)}
                      className="w-full bg-white border border-neutral-300 p-2 rounded text-xs font-mono focus:outline-none focus:border-black font-semibold"
                    />
                    <span className="text-[10px] text-neutral-500 block mt-1">
                      💡 PhonePe / GPay / Paytm se payment complete karne ke baad UTR number yahan likhein.
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Order Total & Place Order Button */}
            <div className="border-t border-neutral-200 pt-4 space-y-3">
              <div className="bg-neutral-50 p-3 rounded-md space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal ({totalItemCount} tees)</span>
                  <span>₹{rawSubtotal}</span>
                </div>
                {comboDiscount > 0 && (
                  <div className="flex justify-between text-amber-700 font-bold">
                    <span>Buy 2 @ ₹999 Combo Savings</span>
                    <span>-₹{comboDiscount}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Coupon Discount ({couponCode})</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery & Handling</span>
                  <span className="text-emerald-700 font-bold uppercase">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-black text-neutral-900 border-t border-neutral-200 pt-1.5">
                  <span>FINAL AMOUNT PAYABLE:</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black hover:bg-neutral-800 text-white py-4 rounded-md font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    SENDING ORDER TO WHATSAPP & GMAIL...
                  </span>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                    <span>
                      CONFIRM ORDER ({paymentMethod === 'cod' ? 'CASH ON DELIVERY' : 'PREPAID UPI'}) • ₹{finalTotal}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-neutral-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp & Gmail Order Sync
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-neutral-700" /> Fast Dispatch from Chhattisgarh Hub
                </span>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

