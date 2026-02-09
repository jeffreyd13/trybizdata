import React from 'react';

const GaugeChart = ({ value, projectedSales, size = 180 }) => {
  // Clamp value between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);
  
  // Calculate angles for speedometer style (upside-down U, opening downward)
  // 0% = -180deg (left), 100% = 0deg (right) - arc curves downward like a rainbow
  const startAngle = -180;
  const endAngle = 0;
  const valueAngle = startAngle + (clampedValue / 100) * 180;
  
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 20;
  const innerRadius = radius * 0.7;
  
  // Helper to convert angle to coordinates
  const polarToCartesian = (angle, r) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad)
    };
  };
  
  // Create arc path
  const createArc = (startAng, endAng, outerR, innerR) => {
    const start = polarToCartesian(startAng, outerR);
    const end = polarToCartesian(endAng, outerR);
    const innerStart = polarToCartesian(endAng, innerR);
    const innerEnd = polarToCartesian(startAng, innerR);
    
    const largeArcFlag = Math.abs(endAng - startAng) > 180 ? 1 : 0;
    
    return `
      M ${start.x} ${start.y}
      A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${end.x} ${end.y}
      L ${innerStart.x} ${innerStart.y}
      A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${innerEnd.x} ${innerEnd.y}
      Z
    `;
  };
  
  // Tick marks at key positions
  const ticks = [0, 25, 50, 75, 100];
  
  // Needle
  const needleLength = radius - 5;
  const needleEnd = polarToCartesian(valueAngle, needleLength);
  const needleBase1 = polarToCartesian(valueAngle - 90, 4);
  const needleBase2 = polarToCartesian(valueAngle + 90, 4);
  
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 45} viewBox={`0 0 ${size} ${size / 2 + 45}`}>
        {/* Background arc (unmet goal - light gray) */}
        <path
          d={createArc(startAngle, endAngle, radius, innerRadius)}
          fill="#E5E7EB"
          stroke="#D1D5DB"
          strokeWidth={1}
        />
        
        {/* Achieved arc (green) */}
        {clampedValue > 0 && (
          <path
            d={createArc(startAngle, valueAngle, radius, innerRadius)}
            fill="#22C55E"
          />
        )}
        
        {/* Tick marks */}
        {ticks.map((tick) => {
          const angle = startAngle + (tick / 100) * 180;
          const outerPoint = polarToCartesian(angle, radius + 2);
          const innerPoint = polarToCartesian(angle, radius - 3);
          const labelPoint = polarToCartesian(angle, radius + 14);
          
          return (
            <g key={tick}>
              <line
                x1={innerPoint.x}
                y1={innerPoint.y}
                x2={outerPoint.x}
                y2={outerPoint.y}
                stroke="#6B7280"
                strokeWidth={1.5}
              />
              <text
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-neutral-500"
                style={{ fontSize: '8px', fontWeight: '500' }}
              >
                {tick}%
              </text>
            </g>
          );
        })}
        
        {/* Needle */}
        <polygon
          points={`
            ${needleEnd.x},${needleEnd.y}
            ${needleBase1.x},${needleBase1.y}
            ${needleBase2.x},${needleBase2.y}
          `}
          fill="#1F2937"
        />
        
        {/* Needle center circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={5}
          fill="#1F2937"
        />
        
        {/* Current percentage display */}
        <text
          x={centerX}
          y={centerY + 22}
          textAnchor="middle"
          className="font-mono font-bold fill-neutral-800"
          style={{ fontSize: '16px' }}
        >
          {clampedValue.toFixed(0)}%
        </text>
        
        {/* Projected sales at bottom */}
        <text
          x={centerX}
          y={centerY + 40}
          textAnchor="middle"
          className="fill-neutral-600"
          style={{ fontSize: '10px', fontWeight: '500' }}
        >
          €{projectedSales?.toLocaleString() || '0'}
        </text>
      </svg>
    </div>
  );
};

export default GaugeChart;
