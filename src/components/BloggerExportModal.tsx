import React, { useState } from 'react';
import { X, Copy, Check, Code, Download, FileCode, Sparkles, Layout } from 'lucide-react';

interface BloggerExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BloggerExportModal: React.FC<BloggerExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'theme' | 'page'>('theme');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleCopyTheme = async () => {
    setLoading(true);
    try {
      const res = await fetch('/kodabhat-blogger-theme.xml');
      const xmlText = await res.text();
      await navigator.clipboard.writeText(xmlText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Code copy karne me error aaya. Aap "Download Theme .xml" button use karein.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPage = async () => {
    setLoading(true);
    try {
      const res = await fetch('/blogger_template.html');
      const htmlText = await res.text();
      await navigator.clipboard.writeText(htmlText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Code copy karne me error aaya. Aap "Download .html" button use karein.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadTheme = () => {
    const link = document.createElement('a');
    link.href = '/kodabhat-blogger-theme.xml';
    link.download = 'kodabhat-blogger-theme.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPage = () => {
    const link = document.createElement('a');
    link.href = '/blogger_template.html';
    link.download = 'kodabhat-clothing-blogger.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-display font-black text-base sm:text-lg uppercase tracking-tight">
                BLOGGER.COM THEME & STORE CONVERTER
              </h3>
              <p className="text-[10px] sm:text-xs text-neutral-400 font-semibold">
                Blogger Blog Theme Upload (.xml) & Store Landing Page (.html)
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-neutral-400 hover:text-white rounded">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-neutral-200 bg-neutral-100 p-1.5 gap-1.5">
          <button
            onClick={() => setActiveTab('theme')}
            className={`flex-1 py-2.5 px-3 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition ${
              activeTab === 'theme'
                ? 'bg-black text-white shadow-sm'
                : 'bg-transparent text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            <FileCode className="w-4 h-4 text-amber-400" />
            <span>1. BLOGGER THEME UPLOAD (.XML)</span>
          </button>
          <button
            onClick={() => setActiveTab('page')}
            className={`flex-1 py-2.5 px-3 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition ${
              activeTab === 'page'
                ? 'bg-black text-white shadow-sm'
                : 'bg-transparent text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            <Code className="w-4 h-4 text-emerald-400" />
            <span>2. BLOGGER PAGE / POST (.HTML)</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          
          {activeTab === 'theme' ? (
            /* Tab 1: Full Theme Upload XML */
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-300 rounded-lg p-3.5 space-y-1.5 text-amber-950 font-medium">
                <div className="flex items-center gap-2 font-black text-amber-900 text-xs sm:text-sm uppercase">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Blogger Full XML Theme (Direct Upload Ready)</span>
                </div>
                <p className="text-xs">
                  Is <strong>.XML Theme File</strong> ko Blogger Dashboard ke <strong>Theme &gt; Restore / Upload</strong> se direct upload karne par aapka poora blog ek professional <strong>Kodabhat Clothing eCommerce Store</strong> ban jayega!
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownloadTheme}
                  className="flex-1 bg-black hover:bg-neutral-800 text-white py-3.5 px-4 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>DOWNLOAD THEME (.XML FILE)</span>
                </button>

                <button
                  onClick={handleCopyTheme}
                  disabled={loading}
                  className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 py-3.5 px-4 rounded-lg font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                      <span>COPIED XML CODE!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>COPY XML CODE</span>
                    </>
                  )}
                </button>
              </div>

              {/* Step by step Theme upload */}
              <div className="space-y-3 border-t border-neutral-200 pt-3">
                <h4 className="font-black text-xs sm:text-sm uppercase tracking-wide text-neutral-900">
                  ⚡ Blogger Theme Kaise Upload Karein (Easy 4 Steps):
                </h4>

                <div className="space-y-2 text-xs text-neutral-700">
                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                    <div>
                      Upar diye gaye black button se <strong>"DOWNLOAD THEME (.XML FILE)"</strong> download karein.
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                    <div>
                      <strong>Blogger.com</strong> kholen aur left sidebar me <strong>"Theme" (थीम)</strong> par click karein.
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                    <div>
                      CUSTOMIZE ke bagal me <strong>V (Down arrow / 3 Dots)</strong> par click karke <strong>"Restore"</strong> (या <strong>"Edit HTML"</strong>) chunein.
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">4</span>
                    <div>
                      <strong>"Upload"</strong> par click karke download ki hui <code>kodabhat-blogger-theme.xml</code> file select karein. Done! Aapki website live ho jayegi.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Tab 2: Single Page HTML */
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3.5 space-y-1.5 text-emerald-950 font-medium">
                <div className="flex items-center gap-2 font-black text-emerald-900 text-xs sm:text-sm uppercase">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Blogger Single Page / Post HTML</span>
                </div>
                <p className="text-xs">
                  Agar aap current theme change nahi karna chahte aur sirf ek naya <strong>"Store Page"</strong> ya <strong>"Post"</strong> banana chahte hain, to is HTML code ko use karein.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopyPage}
                  disabled={loading}
                  className="flex-1 bg-black hover:bg-neutral-800 text-white py-3.5 px-4 rounded-lg font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                      <span>COPIED TO CLIPBOARD!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>1-CLICK COPY HTML CODE</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDownloadPage}
                  className="bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 py-3.5 px-4 rounded-lg font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD .HTML FILE</span>
                </button>
              </div>

              {/* Step by step Page upload */}
              <div className="space-y-3 border-t border-neutral-200 pt-3">
                <h4 className="font-black text-xs sm:text-sm uppercase tracking-wide text-neutral-900">
                  📌 Blogger Page Me Kaise Dalein:
                </h4>

                <div className="space-y-2 text-xs text-neutral-700">
                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                    <div>
                      Blogger dashboard me <strong>"Pages"</strong> par jayein aur <strong>"New Page"</strong> banayein.
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                    <div>
                      Editor me left side <strong>Pencil ✏️</strong> icon se <strong>"HTML view" (&lt;/&gt;)</strong> select karein.
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                    <span className="bg-black text-white font-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                    <div>
                      Pura code paste karke <strong>"Publish"</strong> kar dein!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-neutral-100 border-t border-neutral-200 flex items-center justify-between">
          <span className="text-[11px] text-neutral-500 font-bold">
            WhatsApp (+91 99261 07490) &amp; Gmail Sync Included
          </span>
          <button
            onClick={onClose}
            className="bg-black hover:bg-neutral-800 text-white px-5 py-2 rounded-md font-bold text-xs uppercase"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
};
