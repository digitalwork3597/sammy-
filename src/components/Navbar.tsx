import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, MapPin, Phone, User, Tag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenConcierge: () => void;
  onOpenSearch: () => void;
  onOpenStores: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  currentPath?: string;
  onNavigateHome?: () => void;
  onNavigateTo?: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenConcierge,
  onOpenSearch,
  onOpenStores,
  onOpenContact,
  onOpenAccount,
  searchQuery,
  onSearchChange,
  currentPath = '/',
  onNavigateHome,
  onNavigateTo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainNavLinks = [
    { name: 'Home', href: '/', action: 'home' },
    { name: 'All Watches', href: '/all-watches', action: 'all-watches' },
    { name: 'Classic Watches', href: '/classic-watches', action: 'classic' },
    { name: 'Luxury Watches', href: '/luxury-watches', action: 'luxury' },
    { name: 'Sports Watches', href: '/sports-watches', action: 'sports' },
    { name: 'Smart Watches', href: '/smart-watches', action: 'smart' },
    { name: 'New Arrivals', href: '#new-arrivals', action: 'section', sectionId: 'new-arrivals' },
    { name: 'Best Sellers', href: '#bestsellers', action: 'section', sectionId: 'bestsellers' },
    { name: 'Offers', href: '/offers', action: 'offers' },
    { name: 'Stores', href: '#stores', action: 'stores' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: typeof mainNavLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.action === 'home') {
      if (onNavigateHome) onNavigateHome();
      else if (onNavigateTo) onNavigateTo('/');
    } else if (link.action === 'all-watches') {
      if (onNavigateTo) onNavigateTo('/all-watches');
    } else if (link.action === 'categories') {
      if (onNavigateTo) onNavigateTo('/categories');
    } else if (link.action === 'luxury') {
      if (onNavigateTo) onNavigateTo('/luxury-watches');
    } else if (link.action === 'classic') {
      if (onNavigateTo) onNavigateTo('/classic-watches');
    } else if (link.action === 'sports') {
      if (onNavigateTo) onNavigateTo('/sports-watches');
    } else if (link.action === 'smart') {
      if (onNavigateTo) onNavigateTo('/smart-watches');
    } else if (link.action === 'offers') {
      if (onNavigateTo) onNavigateTo('/offers');
    } else if (link.action === 'stores') {
      onOpenStores();
    } else if (link.action === 'section') {
      if (currentPath !== '/' && currentPath !== '/all-watches') {
        if (onNavigateHome) onNavigateHome();
        setTimeout(() => {
          const el = document.getElementById(link.sectionId || '');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const el = document.getElementById(link.sectionId || '');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed w-full z-40 top-0 left-0 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/20 text-white transition-all duration-300">
      
      {/* 1. TOP HEADER (Light neutral or refined dark accents matching luxury standards) */}
      <div className="bg-[#141414] border-b border-white/10 px-4 sm:px-8 py-2 text-xs font-medium text-neutral-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Top Left: Stores & Contact Us */}
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenStores}
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Stores</span>
            </button>
            <button
              onClick={onOpenContact}
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Contact Us</span>
            </button>
          </div>

          {/* Top Center: TURADO Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateHome) onNavigateHome();
              else if (onNavigateTo) onNavigateTo('/');
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#AA7C11] via-[#D4AF37] to-[#FFF1B5] p-[1px] shadow-sm shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center">
                <span className="font-serif text-[#D4AF37] font-bold text-xs">T</span>
              </div>
            </div>
            <span className="text-xl font-serif font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#FFF1B5] via-[#D4AF37] to-[#AA7C11]">
              TURADO
            </span>
          </a>

          {/* Top Right: Wishlist, Account, Shopping Bag */}
          <div className="flex items-center gap-5">
            
            {/* AI Concierge Stylist */}
            <button
              onClick={onOpenConcierge}
              className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-semibold hover:bg-[#D4AF37]/20 transition-all"
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>AI Stylist</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative p-1 hover:text-[#D4AF37] transition-colors flex items-center gap-1"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 text-neutral-300 hover:text-[#D4AF37]" />
              <span className="hidden sm:inline text-[11px]">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              onClick={onOpenAccount}
              className="p-1 hover:text-[#D4AF37] transition-colors flex items-center gap-1"
              aria-label="Account"
            >
              <User className="w-4 h-4 text-neutral-300 hover:text-[#D4AF37]" />
              <span className="hidden sm:inline text-[11px]">Account</span>
            </button>

            {/* Shopping Bag / Cart */}
            <button
              onClick={onOpenCart}
              className="relative p-1 hover:text-[#D4AF37] transition-colors flex items-center gap-1"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden sm:inline text-[11px] font-bold text-white">Bag</span>
              {cartCount > 0 && (
                <span className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

          </div>

        </div>
      </div>

      {/* 2. MAIN NAVIGATION ROW WITH INTEGRATED SEARCH BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center space-x-5 text-[11px] uppercase tracking-widest font-semibold text-neutral-300">
          {mainNavLinks.map((link) => {
            const isActive =
              (link.name === 'Home' && currentPath === '/') ||
              (link.name === 'All Watches' && currentPath === '/all-watches') ||
              (link.name === 'Luxury Watches' && currentPath === '/luxury-watches') ||
              (link.name === 'Classic Watches' && currentPath === '/classic-watches') ||
              (link.name === 'Sports Watches' && currentPath === '/sports-watches') ||
              (link.name === 'Smart Watches' && currentPath === '/smart-watches') ||
              (link.name === 'Offers' && currentPath === '/offers');

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`hover:text-[#D4AF37] transition-colors py-1 cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-[#D4AF37] font-extrabold border-b border-[#D4AF37]' : ''
                }`}
              >
                {link.name === 'Luxury Watches' ? (
                  <span className="text-[#D4AF37] font-extrabold">LUXE</span>
                ) : (
                  link.name
                )}
              </a>
            );
          })}
        </div>

        {/* Medium Screen Nav Links (Condensed) */}
        <div className="hidden lg:flex xl:hidden items-center space-x-4 text-[11px] uppercase tracking-wider font-semibold text-neutral-300">
          <a href="/" onClick={(e) => { e.preventDefault(); if (onNavigateHome) onNavigateHome(); }} className="hover:text-[#D4AF37]">Home</a>
          <a href="/all-watches" onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/all-watches'); }} className="hover:text-[#D4AF37]">All Watches</a>
          <a href="/luxury-watches" onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/luxury-watches'); }} className="text-[#D4AF37] font-bold">LUXE</a>
          <a href="/classic-watches" onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/classic-watches'); }} className="hover:text-[#D4AF37]">Classic</a>
          <a href="/sports-watches" onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/sports-watches'); }} className="hover:text-[#D4AF37]">Sports</a>
          <a href="/smart-watches" onClick={(e) => { e.preventDefault(); if (onNavigateTo) onNavigateTo('/smart-watches'); }} className="hover:text-[#D4AF37]">Smart</a>
        </div>

        {/* Large Search Bar on the Right */}
        <div className="flex-1 max-w-sm lg:max-w-xs relative">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search TURADO watches..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={onOpenSearch}
              className="w-full pl-9 pr-8 py-2 bg-black/60 border border-white/20 rounded-full text-xs text-white placeholder-neutral-400 focus:outline-none focus:border-[#D4AF37] transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 text-neutral-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-300 hover:text-[#D4AF37]"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111111]/98 border-b border-[#D4AF37]/20 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300 text-left">
          
          <div className="flex flex-col space-y-3">
            {mainNavLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="text-sm font-semibold uppercase tracking-widest text-neutral-300 hover:text-[#D4AF37] py-1 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenStores(); }}
              className="py-2.5 px-4 rounded-xl bg-black border border-white/10 text-xs font-semibold text-neutral-200 flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Locate Boutiques & Salons</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="py-2.5 px-4 rounded-xl bg-black border border-white/10 text-xs font-semibold text-neutral-200 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Contact Horological Advisor</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConcierge(); }}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask TURADO AI Stylist</span>
            </button>
          </div>

        </div>
      )}

    </header>
  );
};
