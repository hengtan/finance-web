// components/background/Backdrop.tsx
"use client";

export default function Backdrop() {
    return (
        <div className="pointer-events-none fixed inset-0 -z-10">
            {/* Subtle grid overlay */}
            <div className="absolute inset-0 bg-grid-fade" />

            {/* Soft radial glow blobs */}
            <div className="absolute -top-24 -left-24 h-[38rem] w-[38rem] rounded-full opacity-25 blur-3xl"
                 style={{
                     background:
                         "radial-gradient(closest-side, rgba(155,135,245,0.45), transparent 65%)",
                 }}
            />
            <div className="absolute -bottom-32 -right-24 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl"
                 style={{
                     background:
                         "radial-gradient(closest-side, rgba(56,189,248,0.45), transparent 65%)",
                 }}
            />

            {/* Vignette to keep edges darker */}
            <div className="absolute inset-0 vignette" />
        </div>
    );
}