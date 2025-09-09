import React from 'react';
import { SvgIcon } from '@mui/material';

/**
 * INZOZI Logo component.
 * A modern, stylized SVG logo.
 * It consists of an abstract roofline icon and the word "INZOZI" in a modern, condensed font style.
 * It inherits the color of its parent element.
 */
const InzoziLogo = (props) => (
  <SvgIcon
    viewBox="0 0 230 50"
    sx={{ width: 'auto', height: 32, verticalAlign: 'middle' }}
    {...props}
  >
    {/* Abstract roofline icon */}
    <path d="M0 20 L25 5 L50 20" stroke="currentColor" strokeWidth="4" fill="none" />
    
    {/* Text "INZOZI" with modern font style */}
    <text 
      x="65" 
      y="38" 
      fontFamily="'protest'" 
      fontSize="38" 
      fontWeight="500" 
      letterSpacing="2" 
      fill="currentColor"
    >
      INZOZI
    </text>
  </SvgIcon>
);

export default InzoziLogo;