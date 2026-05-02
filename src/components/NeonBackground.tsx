export default function NeonBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-deep-dark overflow-hidden">
      {/* Dynamic Gradients */}
      <div 
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] animate-pulse"
        style={{ background: 'radial-gradient(circle, #bc13fe 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full opacity-20 blur-[100px] animate-pulse"
        style={{ background: 'radial-gradient(circle, #00ffff 0%, transparent 70%)', animationDelay: '1s' }}
      />
      
      {/* Scanning Line */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div 
          className="w-full h-[2px] bg-white animate-[scan_8s_linear_infinite]"
          style={{ backgroundImage: 'linear-gradient(to right, transparent, rgba(255,255,255,0.5), transparent)' }}
        />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.07]"
        style={{ 
          backgroundImage: `radial-gradient(#22d3ee 0.5px, transparent 0.5px)`,
          backgroundSize: '24px 24px'
        }}
      />
    </div>
  );
}
