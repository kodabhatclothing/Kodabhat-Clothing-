import React, { useState } from 'react';
import { Order } from '../types';
import { X, Search, Package, Truck, CheckCircle2, Clock, MapPin, ChevronRight } from 'lucide-react';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(orders[0] || null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchPerformed(true);
    const query = searchQuery.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.id.toLowerCase().includes(query) ||
        o.address.phone.includes(query) ||
        o.trackingNumber.toLowerCase().includes(query)
    );
    setSearchedOrder(found || null);
  };

  const steps = [
    { label: 'Order Confirmed', time: 'Aug 21, 09:30 PM', completed: true },
    { label: 'Packed & Dispatched from Kodabhat Hub', time: 'Aug 22, 10:15 AM', completed: true },
    { label: 'In Transit via Delhivery Express', time: 'In Transit', completed: true },
    { label: 'Out for Delivery', time: 'Expected Soon', completed: false },
    { label: 'Delivered to Doorstep', time: 'Pending', completed: false },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-400" />
            <h3 className="font-display font-black text-base sm:text-lg uppercase tracking-tight">
              TRACK YOUR STREETWEAR ORDER
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 sm:p-6 bg-neutral-50 border-b border-neutral-200">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter Order ID (e.g. KC-582910) or Phone Number"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 rounded text-xs font-semibold uppercase focus:outline-none focus:border-black"
              />
              <Search className="w-4 h-4 text-neutral-400 absolute right-3 top-3" />
            </div>
            <button
              type="submit"
              className="bg-black text-white px-5 py-2.5 rounded text-xs font-black uppercase hover:bg-neutral-800"
            >
              TRACK
            </button>
          </form>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {searchedOrder ? (
            <div className="space-y-6">
              {/* Status Header */}
              <div className="bg-neutral-900 text-white p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] text-amber-400 font-black uppercase tracking-widest">
                    LIVE STATUS: IN TRANSIT
                  </div>
                  <div className="font-display font-black text-lg text-white uppercase">
                    Order {searchedOrder.id}
                  </div>
                  <div className="text-xs text-neutral-400">
                    Carrier: {searchedOrder.carrier} • AWB: {searchedOrder.trackingNumber}
                  </div>
                </div>

                <div className="text-right sm:text-right">
                  <div className="text-[10px] text-neutral-400 uppercase">Estimated Delivery</div>
                  <div className="text-sm font-black text-amber-400">
                    {searchedOrder.estimatedDelivery || 'In 2-3 Days'}
                  </div>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="space-y-4 px-2">
                <div className="text-xs font-black uppercase tracking-wider text-neutral-500">
                  SHIPMENT TIMELINE:
                </div>

                <div className="relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                  {steps.map((s, idx) => (
                    <div key={idx} className="relative flex items-start gap-3 text-xs">
                      <div
                        className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center ${
                          s.completed
                            ? 'bg-black text-amber-400 ring-4 ring-white'
                            : 'bg-neutral-200 text-neutral-400 ring-4 ring-white'
                        }`}
                      >
                        {s.completed ? (
                          <CheckCircle2 className="w-4 h-4 fill-black text-amber-400" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                      </div>

                      <div>
                        <div
                          className={`font-bold ${
                            s.completed ? 'text-neutral-900' : 'text-neutral-400'
                          }`}
                        >
                          {s.label}
                        </div>
                        <div className="text-[10px] text-neutral-500">{s.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Items in this order */}
              <div className="border-t border-neutral-200 pt-4">
                <div className="text-xs font-black uppercase text-neutral-500 mb-2">
                  ORDER CONTENTS:
                </div>
                <div className="space-y-2">
                  {searchedOrder.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 bg-neutral-50 rounded border border-neutral-200 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={it.product.images.front}
                          alt={it.product.name}
                          className="w-10 h-12 object-cover rounded bg-neutral-200"
                        />
                        <div>
                          <div className="font-bold text-neutral-900 uppercase truncate">
                            {it.product.name}
                          </div>
                          <div className="text-[11px] text-neutral-500">
                            Size: {it.size} • Qty: {it.quantity}
                          </div>
                        </div>
                      </div>
                      <span className="font-black text-neutral-900">
                        ₹{it.product.price * it.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-neutral-50 p-3.5 rounded-lg border border-neutral-200 text-xs space-y-1">
                <div className="font-bold text-neutral-900 flex items-center gap-1.5 uppercase">
                  <MapPin className="w-3.5 h-3.5 text-neutral-700" /> Delivery Address:
                </div>
                <div className="text-neutral-700">
                  {searchedOrder.address.fullName}, {searchedOrder.address.addressLine},{' '}
                  {searchedOrder.address.city}, {searchedOrder.address.state} -{' '}
                  {searchedOrder.address.pincode}
                </div>
                <div className="text-neutral-500 font-medium">
                  Contact: +91 {searchedOrder.address.phone}
                </div>
              </div>
            </div>
          ) : searchPerformed ? (
            <div className="text-center py-12 space-y-3">
              <Package className="w-12 h-12 text-neutral-300 mx-auto" />
              <div className="font-display font-bold text-neutral-800 text-base">
                NO ORDER FOUND FOR &quot;{searchQuery}&quot;
              </div>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Please check the Order ID or phone number entered during checkout. Orders placed in the current session will appear automatically.
              </p>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Truck className="w-12 h-12 text-neutral-300 mx-auto" />
              <div className="font-display font-bold text-neutral-800 text-base">
                ENTER YOUR ORDER ID OR PHONE NUMBER
              </div>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Track your package in real-time across all Indian courier networks.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-50 border-t border-neutral-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-white px-6 py-2 rounded text-xs font-bold uppercase tracking-wider"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
