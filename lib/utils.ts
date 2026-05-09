import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const formatCurrency = (value:number)=> new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);

export function formatFees(amount: number): string {
  if (!amount) return 'N/A'
  if (amount >= 100000) {
    return '\u20B9' + (amount/100000).toFixed(1) + 'L/yr'
  }
  return '\u20B9' + (amount/1000).toFixed(0) + 'K/yr'
}

export function formatPackage(lpa: number): string {
  if (!lpa) return 'N/A'
  return '\u20B9' + lpa + ' LPA'
}
