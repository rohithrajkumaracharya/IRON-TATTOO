import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/** Crisp minimalist geometric raven crest matching the monochrome silhouette aesthetic */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M32 6C21.5 6 14 13.8 14 24.4C14 31.2 17.3 36.8 22 40.4L19 46L26.5 44.2L32 58L37.5 44.2L45 46L42 40.4C46.7 36.8 50 31.2 50 24.4C50 13.8 42.5 6 32 6Z"
      fill="#F2EEE8"
    />
    <path d="M10 21L17 25.5L13.5 31.5L10 21Z" fill="#F2EEE8" />
    <path d="M54 21L47 25.5L50.5 31.5L54 21Z" fill="#F2EEE8" />
    <path d="M21 24.5L29 29.5L25.5 32.5L21 24.5Z" fill="#000000" />
    <path d="M43 24.5L35 29.5L38.5 32.5L43 24.5Z" fill="#000000" />
    <path d="M32 32L28.5 40.5L32 45.5L35.5 40.5L32 32Z" fill="#000000" />
  </svg>
);

export const GoogleLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
    <path
      fill="#4285F4"
      d="M43.61 24.46c0-1.36-.12-2.66-.34-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5h6.6c3.85-3.55 6.09-8.78 6.09-14.67z"
    />
    <path
      fill="#34A853"
      d="M24 44c5.5 0 10.12-1.82 13.5-4.94l-6.6-5a12.3 12.3 0 0 1-6.9 1.94 12.03 12.03 0 0 1-11.3-8.25H5.9v5.16A20 20 0 0 0 24 44z"
    />
    <path
      fill="#FBBC05"
      d="M12.7 27.75A12 12 0 0 1 12 24c0-1.3.23-2.57.7-3.75v-5.16H5.9A19.9 19.9 0 0 0 4 24c0 3.2.77 6.24 1.9 8.91l6.8-5.16z"
    />
    <path
      fill="#EA4335"
      d="M24 12c3 0 5.69 1.04 7.81 3.06l5.86-5.86A19.22 19.22 0 0 0 24 4 20 20 0 0 0 5.9 15.09l6.8 5.16A12.03 12.03 0 0 1 24 12z"
    />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FD5949" />
        <stop offset="50%" stopColor="#D6249F" />
        <stop offset="100%" stopColor="#285AEB" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="url(#ig-grad)" strokeWidth="2" />
    <circle cx="12" cy="12" r="4.2" stroke="url(#ig-grad)" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="#D6249F" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
    <path
      d="M16 4C9.37 4 4 9.37 4 16C4 18.23 4.61 20.32 5.67 22.11L4.2 27.6L9.84 26.15C11.57 27.14 13.72 27.71 16 27.71C22.63 27.71 28 22.34 28 15.71C28 9.08 22.63 4 16 4Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M12.3 10.9C12 10.3 11.7 10.28 11.42 10.27C11.18 10.26 10.9 10.26 10.63 10.26C10.35 10.26 9.9 10.36 9.52 10.78C9.14 11.2 8.08 12.19 8.08 14.21C8.08 16.23 9.55 18.18 9.76 18.45C9.97 18.73 12.61 22.97 16.79 24.62C20.26 25.99 20.97 25.72 21.72 25.65C22.47 25.58 24.16 24.65 24.5 23.69C24.85 22.73 24.85 21.91 24.75 21.74C24.64 21.57 24.37 21.46 23.95 21.26C23.54 21.05 21.5 20.05 21.12 19.91C20.74 19.77 20.46 19.71 20.19 20.12C19.91 20.53 19.12 21.46 18.88 21.74C18.64 22.01 18.4 22.05 17.98 21.84C17.57 21.63 16.23 21.2 14.65 19.79C13.42 18.69 12.59 17.34 12.35 16.93C12.11 16.51 12.32 16.29 12.53 16.08C12.72 15.9 12.95 15.6 13.15 15.36C13.36 15.12 13.43 14.94 13.57 14.67C13.71 14.39 13.64 14.15 13.53 13.94C13.43 13.74 12.63 11.69 12.3 10.9Z"
      fill="currentColor"
    />
  </svg>
);
