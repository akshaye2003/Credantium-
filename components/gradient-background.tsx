"use client"

export function GradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Subtle ambient orbs - no animation */}
      <div 
        className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full blur-[150px] opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(0, 212, 170, 0.08) 0%, transparent 60%)' }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(0, 212, 170, 0.06) 0%, transparent 60%)' }}
      />

      {/* Very subtle grid */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 212, 170, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 212, 170, 0.3) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  )
}
