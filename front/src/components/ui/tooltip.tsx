"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider
const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
    React.ElementRef<typeof TooltipPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, side = "right", sideOffset = 8, ...props }, ref) => (
    <TooltipPrimitive.Content
        ref={ref}
        side={side}
        sideOffset={sideOffset}
        className={cn(
            // fundo branco liso
            "z-50 rounded-md bg-white px-3 py-1.5",
            "text-xs text-gray-900 shadow-md",
            "animate-in fade-in-50 zoom-in-95 data-[state=closed]:animate-out",
            className
        )}
        {...props}
    >
        {props.children}
        {/* seta branca sem borda */}
        <TooltipPrimitive.Arrow className="fill-white" />
    </TooltipPrimitive.Content>
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }