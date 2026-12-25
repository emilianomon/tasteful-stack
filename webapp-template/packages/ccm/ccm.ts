import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function ccm(...inputs: Array<ClassValue>) {
  const result = twMerge(clsx(inputs));
  return result;
}
