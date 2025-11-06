import React from 'react';

export const SeatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        {...props}
    >
        <path d="M4 18.5V9.5C4 8.12 5.12 7 6.5 7H17.5C18.88 7 20 8.12 20 9.5V18.5C20 19.88 18.88 21 17.5 21H6.5C5.12 21 4 19.88 4 18.5M6.5 8.5C5.95 8.5 5.5 8.95 5.5 9.5V13H18.5V9.5C18.5 8.95 18.05 8.5 17.5 8.5H6.5M6 3H18C19.1 3 20 3.9 20 5V6H4V5C4 3.9 4.9 3 6 3Z" />
    </svg>
);
