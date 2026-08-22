import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  const instaPosts = [
    {
      id: 1,
      title: 'Model wearing black oversized T-shirt by Kodabhat Clothing',
      tag: '@kodabhatclothing',
      likes: '1.4k',
      comments: '86',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80',
      label: 'STREET DROP',
    },
    {
      id: 2,
      title: 'Back print graphic typography streetwear shot',
      tag: '#180GSM',
      likes: '2.1k',
      comments: '124',
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80',
      label: 'BACK PRINT',
    },
    {
      id: 3,
      title: 'Dense 180 GSM combed cotton fabric closeup texture',
      tag: '#HeavyweightCotton',
      likes: '950',
      comments: '42',
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80',
      label: 'FABRIC CLOSEUP',
    },
    {
      id: 4,
      title: 'Urban Indian streetwear aesthetic lifestyle Kodabhat',
      tag: '@kodabhatclothing',
      likes: '3.2k',
      comments: '189',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
      label: 'LIFESTYLE',
    },
    {
      id: 5,
      title: 'Streetwear product flat lay with accessories & silver chain',
      tag: '#StreetFit',
      likes: '1.8k',
      comments: '91',
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
      label: 'FLAT LAY',
    },
    {
      id: 6,
      title: 'Customer street-style oversized fit community',
      tag: '#KodabhatStreetwear',
      likes: '2.7k',
      comments: '143',
      image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=600&q=80',
      label: 'COMMUNITY FIT',
    },
  ];

  return (
    <section className="w-full py-12 sm:py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Instagram className="w-3.5 h-3.5 text-amber-700" />
            <span>COMMUNITY & STREET CULTURE</span>
          </div>

          <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-900 uppercase tracking-tight">
            FOLLOW US ON INSTAGRAM
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium">
            Tag <strong className="text-black">@kodabhatclothing</strong> to get featured on our official drop feed
          </p>
        </div>

        {/* 6-Grid Lifestyle Tiles with Hover Zoom */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instaPosts.map((post) => (
            <div
              key={post.id}
              className="group relative aspect-square rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200 cursor-pointer shadow-xs"
            >
              {/* Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />

              {/* Tag in bottom-left */}
              <span className="absolute top-2 left-2 bg-black/75 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider backdrop-blur-xs">
                {post.label}
              </span>

              {/* Hover Dark Overlay with Likes & Comments */}
              <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-white p-3 text-center space-y-2">
                <Instagram className="w-6 h-6 text-amber-400" />
                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-white" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-white" /> {post.comments}
                  </span>
                </div>
                <span className="text-[10px] text-amber-300 font-mono font-bold tracking-wider">
                  {post.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center mt-8">
          <a
            href="https://instagram.com/kodabhatclothing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-black text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <Instagram className="w-4 h-4" />
            <span>JOIN @KODABHATCLOTHING ON INSTAGRAM</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
