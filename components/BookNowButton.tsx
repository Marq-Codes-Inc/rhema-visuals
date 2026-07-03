'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { MessageCircle, Mail } from 'lucide-react';

interface BookNowButtonProps {
  packageName: string;
  packagePrice: number;
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function BookNowButton({
  packageName,
  packagePrice,
  variant = 'primary',
  size = 'md',
  className = '',
}: BookNowButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close context menu when clicking outside of its bounds
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Format currency value cleanly to Ugandan Shillings format (USH X,XXX,XXX)
  const formattedPrice = new Intl.NumberFormat('en-US').format(packagePrice);

  // Business Contacts Configuration
  const businessPhone = '256755311193';
  const businessEmail = 'info@rhemavisuals.com';

  // Structured client message template
  const autoMessage = `Hello Rhema Visuals, I am interested in booking your "${packageName}" package priced at USH ${formattedPrice}. Kindly check your availability for my upcoming dates and guide me on the reservation process.`;

  // Deep-linking URL construction
  const whatsappUrl = `https://wa.me/${businessPhone}?text=${encodeURIComponent(autoMessage)}`;
  const emailUrl = `mailto:${businessEmail}?subject=${encodeURIComponent(`Booking Inquiry: ${packageName}`)}&body=${encodeURIComponent(autoMessage)}`;

  return (
    <div
      className={`relative inline-block w-full sm:w-auto transition-all duration-200 ${isOpen ? 'z-30' : 'z-10'}`}
      ref={menuRef}
    >
      <Button
        size={size}
        variant={variant}
        className={className}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        Book Now
      </Button>
      <div
        className={`absolute left-0 md:left-auto md:right-0 bottom-full mb-3 w-full sm:w-80 light:bg-brand-white dark:bg-brand-darkgray border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl p-4 text-left origin-bottom-left md:origin-bottom-right transition-all duration-200 ease-out
          ${isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
            : 'opacity-0 translate-y-2 scale-95 pointer-events-none invisible'
          }
        `}
      >
        {/* Menu Header Area */}
        <div className="mb-3">
          <h4 className="text-sm font-bold text-brand-black dark:text-brand-white">
            Choose Booking Channel
          </h4>
          <p className="text-secondary text-xs mt-0.5">
            Requesting <span className="text-brand-orange font-semibold">{packageName}</span>
          </p>
        </div>

        {/* Context Options List */}
        <div className="space-y-1">
          {/* WhatsApp DM Option */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/8 transition-colors cursor-pointer group/item"
          >
            <MessageCircle className="w-4 h-4 text-green-600 fill-current shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-brand-black dark:text-brand-white group-hover/item:text-brand-orange transition-colors">
                Chat via WhatsApp
              </span>
              <span className="text-[10px] text-secondary">
                Instant response
              </span>
            </div>
          </a>

          {/* Email Option */}
          <a
            href={emailUrl}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/8 transition-colors cursor-pointer group/item"
          >
            <Mail className="w-4 h-4 text-brand-orange shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-brand-black dark:text-brand-white group-hover/item:text-brand-orange transition-colors">
                Send Email Inquiry
              </span>
              <span className="text-[10px] text-secondary">
                Official quotation
              </span>
            </div>
          </a>
        </div>

        {/* Footnote Guide */}
        <p className="text-[9px] text-secondary mt-3 leading-tight border-t border-black/10 dark:border-white/10 pt-2">
          Opens your native messaging app with pre-filled package data. You can freely edit text before sending.
        </p>
      </div>
    </div>
  );
}