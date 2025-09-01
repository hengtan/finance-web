"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
    React.ElementRef<typeof SliderPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
    return (
        <SliderPrimitive.Root
            ref={ref}
            className={cn(
                "relative flex w-full touch-none select-none items-center",
                className
            )}
            {...props}
        >
            {/* TRACK (fundo sutil) */}
            <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-white/10">
                {/* RANGE (faixa preenchida) */}
                <SliderPrimitive.Range className="absolute h-full bg-primary/60" />
            </SliderPrimitive.Track>

            {/* THUMB (bolinha branca) */}
            {Array.from({ length: (props.value?.length ?? 1) }).map((_, i) => (
                <SliderPrimitive.Thumb
                    key={i}
                    className={cn(
                        "block size-4 rounded-full border border-black/10",
                        "bg-white shadow-[0_2px_10px_rgba(0,0,0,.25)]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                        "disabled:pointer-events-none disabled:opacity-50"
                    )}
                />
            ))}
        </SliderPrimitive.Root>
    )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }