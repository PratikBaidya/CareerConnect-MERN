import clsx from "clsx"
import { twMerge } from "tailwind-merge"

//clsx -> conditinally join classes
//twMerge -> removes conflicting tailwind classes

export const cn = (...inputs) => {
    return twMerge(clsx(...inputs))
}