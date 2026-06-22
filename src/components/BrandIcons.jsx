import React from 'react';

// Custom GitHub Icon that matches Lucide design API
export function Github({ className = 'w-6 h-6', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

// Custom LinkedIn Icon that matches Lucide design API
export function Linkedin({ className = 'w-6 h-6', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Custom WhatsApp Icon
export function WhatsApp({ className = 'w-6 h-6', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12.031 0C5.405 0 0 5.405 0 12.031c0 2.116.551 4.184 1.594 6.002L.15 23.518l5.632-1.478A11.968 11.968 0 0 0 12.031 24c6.626 0 12.031-5.405 12.031-12.031S18.657 0 12.031 0zm3.626 17.262c-.443 1.258-2.54 2.333-3.528 2.477-.812.117-1.879.231-5.32-1.196-4.156-1.724-6.852-6.002-7.058-6.275-.205-.275-1.688-2.247-1.688-4.28 0-2.032 1.066-3.037 1.442-3.447.375-.411.815-.515 1.087-.515.271 0 .542.001.782.012.248.01.58.006.829.608.315.76.994 2.43 1.082 2.607.087.178.134.385.293.684.512.483 1.018.665.485 1.579-.624.773-1.077 1.218-1.503 1.954-2.88 2.012-3.541 2.274-3.957.387-.384.814-1.285.814-1.285s-.273-.464-.616-1.111c-.341-.645-.25-1.069.136-1.458.384-.388.852-.993 1.28-1.493.426-.499.568-.857.85-1.428.284-.572.143-1.071-.07-1.5-.213-.428-.948-2.285-1.298-3.128-.344-.823-.692-.711-.948-.724-.247-.012-.531-.014-.814-.014s-.743.106-1.132.536c-.388.428-1.482 1.448-1.482 3.53s1.517 4.093 1.73 4.379c.212.286 2.986 4.56 7.233 6.393 1.01.436 1.8.697 2.416.892 1.013.322 1.936.276 2.666.168.815-.12 2.502-1.022 2.856-2.008.354-.987.354-1.833.248-2.008-.105-.177-.389-.282-.814-.496z"/>
    </svg>
  );
}
