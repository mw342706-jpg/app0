import React from 'react';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          <h2 className="text-3xl font-serif tracking-wider">FASTIVO</h2>
          
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Pinterest"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0a12 12 0 0 0-4.37 23.17c-.18-1.63-.03-3.58.44-5.05l3.14-13.3a4.77 4.77 0 0 1-.35-1.8c0-1.68.97-2.94 2.18-2.94a1.51 1.51 0 0 1 1.53 1.7c0 1.03-.66 2.58-1 4.01a1.75 1.75 0 0 0 1.78 2.17c2.14 0 3.57-2.75 3.57-6.02 0-2.48-1.67-4.34-4.7-4.34a5.24 5.24 0 0 0-5.45 5.28 3.23 3.23 0 0 0 .68 2.13.45.45 0 0 1 .1.43c-.07.28-.24.98-.27 1.12a.33.33 0 0 1-.48.24c-1.68-.69-2.46-2.54-2.46-4.62 0-3.44 2.9-7.58 8.62-7.58 4.58 0 7.6 3.32 7.6 6.92 0 4.74-2.64 8.32-6.53 8.32a3.48 3.48 0 0 1-2.97-1.52l-.82 3.28c-.33 1.23-1 2.77-1.57 3.82A12 12 0 1 0 12 0z"/>
              </svg>
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="TikTok"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={20} />
            </a>
          </div>
          
          <p className="text-sm text-gray-400">
            © 2025 FASTIVO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
