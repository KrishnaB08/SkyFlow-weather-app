import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely — prevents conflicting utility overrides */
export const cn = (...inputs) => twMerge(clsx(inputs));
