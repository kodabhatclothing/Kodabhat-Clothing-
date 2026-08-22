import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, Smartphone, ArrowRight, ShieldCheck, QrCode } from 'lucide-react';

interface PhonePeQRCodeProps {
  amount: number;
  upiId?: string;
  payeeName?: string;
  orderId?: string;
}

export const PhonePeQRCode: React.FC<PhonePeQRCodeProps> = ({
  amount,
  upiId = '9926107490@upi',
  payeeName = 'Kodabhat Clothing',
  orderId = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  const note = orderId ? `Kodabhat Order ${orderId}` : 'Kodabhat Streetwear';
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;

  useEffect(() => {
    if (!canvasRef.current) return;

    QRCode.toCanvas(
      canvasRef.current,
      upiUrl,
      {
        width: 240,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#ffffff'
        },
        errorCorrectionLevel: 'H' // High error correction so center logo doesn't disrupt scanning
      },
      (error) => {
        if (error) console.error('QR code generation error:', error);
      }
    );
  }, [upiUrl, amount]);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-to-b from-[#5f259f]/10 to-[#5f259f]/5 border-2 border-[#5f259f]/30 rounded-xl p-4 sm:p-5 space-y-4">
      {/* PhonePe Header Branding */}
      <div className="flex items-center justify-between border-b border-[#5f259f]/20 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#5f259f] text-white flex items-center justify-center font-bold text-base shadow-sm">
            पे
          </div>
          <div>
            <div className="font-display font-black text-sm uppercase text-[#29134a] flex items-center gap-1.5">
              <span>PhonePe &amp; All UPI Apps Accepted</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-[11px] text-neutral-600 font-medium">
              100% Secure Instant Payment
            </div>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-bold text-neutral-500 uppercase block">Amount Payable</span>
          <span className="text-base font-black text-emerald-700">₹{amount}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* The QR Code with Center PhonePe Badge */}
        <div className="relative p-2.5 bg-white rounded-xl border border-neutral-300 shadow-md flex flex-col items-center shrink-0">
          <div className="relative flex items-center justify-center">
            <canvas ref={canvasRef} className="w-44 h-44 rounded-lg block" />
            
            {/* Center PhonePe 'पे' Logo Stamp matching uploaded screenshot */}
            <div className="absolute w-10 h-10 bg-black text-white rounded-full flex items-center justify-center border-2 border-white shadow-md pointer-events-none">
              <span className="font-black text-lg leading-none select-none">पे</span>
            </div>
          </div>

          <div className="mt-2 text-center">
            <span className="text-[11px] font-black text-neutral-900 uppercase tracking-wide">
              Scan to Pay ₹{amount}
            </span>
          </div>
        </div>

        {/* Payment Guide & Quick Actions */}
        <div className="flex-1 space-y-3 text-xs w-full">
          {/* UPI ID Box */}
          <div className="bg-white p-3 rounded-lg border border-neutral-300 space-y-1.5 shadow-2xs">
            <div className="text-[10px] font-bold text-neutral-500 uppercase flex items-center justify-between">
              <span>Official Merchant UPI ID:</span>
              <span className="text-emerald-700 font-bold">● Active</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-black text-sm text-neutral-950 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200 truncate">
                {upiId}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 bg-neutral-900 hover:bg-black text-white px-3 py-1.5 rounded text-[11px] font-bold flex items-center gap-1.5 transition active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Supported Apps Badges */}
          <div className="text-[11px] text-neutral-600 space-y-1">
            <div className="font-bold text-neutral-700">Supported UPI Apps:</div>
            <div className="flex flex-wrap items-center gap-1.5 font-bold text-[10px]">
              <span className="bg-[#5f259f] text-white px-2 py-0.5 rounded">PhonePe</span>
              <span className="bg-[#4285F4] text-white px-2 py-0.5 rounded">Google Pay</span>
              <span className="bg-[#002970] text-white px-2 py-0.5 rounded">Paytm</span>
              <span className="bg-[#0070BA] text-white px-2 py-0.5 rounded">BHIM / UPI</span>
              <span className="bg-neutral-800 text-white px-2 py-0.5 rounded">Cred</span>
            </div>
          </div>

          {/* Direct Pay via Mobile UPI */}
          <a
            href={upiUrl}
            className="w-full bg-[#5f259f] hover:bg-[#4d1d82] text-white py-2.5 px-4 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition active:scale-98"
          >
            <Smartphone className="w-4 h-4" />
            <span>PAY ₹{amount} VIA ANY UPI APP</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
