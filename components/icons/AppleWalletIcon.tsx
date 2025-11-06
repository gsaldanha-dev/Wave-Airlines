import React from 'react';

export const AppleWalletIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 256 256" 
        fill="currentColor" 
        {...props}
    >
        <path d="M224,48H32A16,16,0,0,0,16,64V200a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64ZM32,200V176H224v24Zm0-40H224v24H32Zm0-40H224v24H32Z" />
    </svg>
);
