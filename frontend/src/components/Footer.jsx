import { Globe, Mail, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-chocolate/10 bg-cream" data-reveal="">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Kriscel Cookies</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-chocolate/70">
            Tasty cookies, gift boxes, and dessert moments wrapped in soft cream, gold, and cocoa.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-chocolate/70">
          <a href="mailto:hello@kriscelcookies.example" className="inline-flex items-center gap-2 hover:text-chocolate">
            <Mail size={16} /> hello@kriscelcookies.example
          </a>
          <a href="tel:+911234567890" className="inline-flex items-center gap-2 hover:text-chocolate">
            <Phone size={16} /> +91 12345 67890
          </a>
          <div className="flex gap-4 pt-2">
            <a href="#" className="hover:text-chocolate">
              <Globe size={18} />
            </a>
            <a href="#" className="hover:text-chocolate">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-luxe">
          <p className="text-sm font-semibold text-chocolate">Opening hours</p>
          <p className="mt-2 text-sm leading-7 text-chocolate/70">
            Monday–Saturday: 9:00 AM to 9:00 PM
            <br />
            Sunday: 10:00 AM to 7:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
