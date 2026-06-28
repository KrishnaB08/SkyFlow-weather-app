import React from 'react';
import { cn } from '../../utils/cn.js';

/** Base glass card — foundation for all weather panels */
const Card = ({ children, className, hover = false, ...props }) => (
  <div className={cn(hover ? 'glass-card-hover' : 'glass-card', 'p-6', className)} {...props}>
    {children}
  </div>
);

export default Card;
