import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...classes: Array<string | undefined | false>) {
    return classes.filter(Boolean).join(" ");
}