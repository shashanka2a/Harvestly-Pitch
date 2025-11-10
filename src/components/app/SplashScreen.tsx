import { useEffect } from 'react';
import { Sprout } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--harvest-green)' }}
    >
      <div className="flex flex-col items-center animate-fade-in">
        <Sprout size={80} color="white" strokeWidth={1.5} />
        <h1 
          style={{ 
            fontFamily: 'var(--font-lora), serif',
            color: 'white',
            marginTop: '2rem'
          }}
          className="text-5xl"
        >
          Harvestly
        </h1>
        <p 
          style={{ 
            fontFamily: 'var(--font-manrope), sans-serif',
            color: 'rgba(255, 255, 255, 0.9)',
            marginTop: '1rem'
          }}
          className="text-lg"
        >
          Fresh from the farm. Direct to your community.
        </p>
      </div>
    </div>
  );
}
