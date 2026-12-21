import React, { useMemo } from 'react';
import { ElementData } from '../types';

interface Props {
  element: ElementData;
}

const ShellDiagram: React.FC<Props> = ({ element }) => {
  const shells = useMemo(() => {
    // Base configurations for Noble Gases
    const nobleBases: Record<string, number[]> = {
      'He': [2],
      'Ne': [2, 8],
      'Ar': [2, 8, 8],
      'Kr': [2, 8, 18, 8],
      'Xe': [2, 8, 18, 18, 8],
      'Rn': [2, 8, 18, 32, 18, 8],
    };

    let counts: number[] = [];
    let configStr = element.electronConfiguration;

    // Handle Noble Gas prefix
    const nobleMatch = configStr.match(/^\[([A-Z][a-z]?)\]/);
    if (nobleMatch) {
      const nobleSym = nobleMatch[1];
      if (nobleBases[nobleSym]) {
        counts = [...nobleBases[nobleSym]];
      }
      // Remove prefix from string for parsing rest
      configStr = configStr.replace(/^\[([A-Z][a-z]?)\]/, '');
    }

    // Parse orbitals: e.g. "4s2", "3d10"
    // Regex matches: (n)(type)(count) like 6s2 -> 6, s, 2
    const regex = /(\d+)([spdf])(\d+)/g;
    let match;

    while ((match = regex.exec(configStr)) !== null) {
      const n = parseInt(match[1]);
      const count = parseInt(match[3]);

      // Ensure array is large enough
      while (counts.length < n) {
        counts.push(0);
      }
      
      counts[n - 1] += count;
    }

    // Fallback for elements without config data (though constants.ts has them)
    // Simple 2-8-8 rule approximation if empty (unlikely with provided data)
    if (counts.length === 0 && element.atomicNumber > 0) {
       // Very naive fallback just to show something if data is broken
       let remaining = element.atomicNumber;
       [2, 8, 18, 32, 32, 18, 8].forEach(capacity => {
           if (remaining <= 0) return;
           const take = Math.min(remaining, capacity);
           counts.push(take);
           remaining -= take;
       });
    }

    return counts;
  }, [element.electronConfiguration, element.atomicNumber]);

  return (
    <div className="flex flex-col items-center justify-center mt-6 text-gray-900">
      <div className="relative w-48 h-48 md:w-56 md:h-56">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Nucleus */}
          <circle cx="100" cy="100" r="15" fill="currentColor" fillOpacity="0.1" />
          <text 
            x="100" 
            y="100" 
            dy="0.3em" 
            textAnchor="middle" 
            fill="currentColor" 
            fontSize="14" 
            fontWeight="bold"
          >
            {element.symbol}
          </text>

          {/* Shells */}
          {shells.map((count, i) => {
            const radius = 25 + (i * 12); // Base radius 25, step 12
            return (
              <g key={i}>
                {/* Orbital Ring */}
                <circle 
                  cx="100" 
                  cy="100" 
                  r={radius} 
                  fill="none" 
                  stroke="currentColor" 
                  strokeOpacity="0.3" 
                  strokeWidth="1" 
                />
                
                {/* Electrons */}
                {Array.from({ length: count }).map((_, j) => {
                  const angle = (2 * Math.PI * j) / count - (Math.PI / 2); // Start from top
                  const x = 100 + radius * Math.cos(angle);
                  const y = 100 + radius * Math.sin(angle);
                  return (
                    <circle 
                      key={j} 
                      cx={x} 
                      cy={y} 
                      r="3" 
                      fill="currentColor" 
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex space-x-2 mt-2 text-xs font-mono font-bold opacity-80">
        {shells.map((c, i) => (
            <span key={i} title={`Shell ${i + 1}`}>
                {c}
            </span>
        ))}
      </div>
      <span className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Electrons per shell</span>
    </div>
  );
};

export default ShellDiagram;