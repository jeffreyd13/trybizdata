import React from 'react';

const GaugeChart = ({ value, target = 85, size = 180 }) => {
  // Clamp value between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);
  const clampedTarget = Math.min(Math.max(target, 0), 100);
  
  // Calculate angles for downward-facing gauge
  // 0% = 90deg (right), 100% = 270deg (left) - sweeps downward
  const valueAngle = 90 + (clampedValue / 100) * 180;
  const targetAngle = 90 + (clampedTarget / 100) * 180;
  
  const centerX = size / 2;
  const centerY = size / 2 - 15;
  const radius = size / 2 - 25;
  const innerRadius = radius * 0.65;
  
  // Helper to convert angle to coordinates
  const polarToCartesian = (angle, r) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad)
    };
  };
  
  // Create arc path
  const createArc = (startAngle, endAngle, outerR, innerR) => {
    const start = polarToCartesian(startAngle, outerR);
    const end = polarToCartesian(endAngle, outerR);
    const innerStart = polarToCartesian(endAngle, innerR);
    const innerEnd = polarToCartesian(startAngle, innerR);
    
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    
    return `
      M ${start.x} ${start.y}
      A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${end.x} ${end.y}
      L ${innerStart.x} ${innerStart.y}
      A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${innerEnd.x} ${innerEnd.y}
      Z
    `;
  };
  
  // Two zones: achieved (green) and remaining (white/light gray)
  const achievedEndAngle = 90 + (clampedValue / 100) * 180;
  
  // Tick marks at key positions
  const ticks = [0, 25, 50, 75, 100];
  
  // Needle path
  const needleLength = radius - 8;
  const needleEnd = polarToCartesian(valueAngle, needleLength);
  const needleBase1 = polarToCartesian(valueAngle - 90, 5);
  const needleBase2 = polarToCartesian(valueAngle + 90, 5);
  
  // Target marker
  const targetOuter = polarToCartesian(targetAngle, radius + 8);
  const targetInner = polarToCartesian(targetAngle, innerRadius - 8);
  
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + 30}`}>
        {/* Background arc (unmet goal - light gray/white) */}
        <path
          d={createArc(90, 270, radius, innerRadius)}
          fill="#E5E7EB"
          stroke="#D1D5DB"
          strokeWidth={1}
        />
        
        {/* Achieved arc (green) */}
        {clampedValue > 0 && (
          <path
            d={createArc(90, achievedEndAngle, radius, innerRadius)}
            fill="#22C55E"
          />
        )}
        
        {/* Tick marks and labels */}
        {ticks.map((tick) => {
          const angle = 90 + (tick / 100) * 180;
          const outerPoint = polarToCartesian(angle, radius + 3);
          const innerPoint = polarToCartesian(angle, radius - 4);
          const labelPoint = polarToCartesian(angle, radius + 16);
          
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
                style={{ fontSize: '9px', fontWeight: '500' }}
              >
                {tick}%
              </text>
            </g>
          );
        })}
        
        {/* Target line */}
        <line
          x1={targetInner.x}
          y1={targetInner.y}
          x2={targetOuter.x}
          y2={targetOuter.y}
          stroke="#EF4444"
          strokeWidth={2}
        />
        
        {/* Target triangle marker */}
        <circle
          cx={targetOuter.x}
          cy={targetOuter.y}
          r={4}
          fill="#EF4444"
        />
        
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
          r={6}
          fill="#1F2937"
        />
        
        {/* Value display */}
        <text
          x={centerX}
          y={centerY + 30}
          textAnchor="middle"
          className="font-mono font-bold fill-neutral-800"
          style={{ fontSize: '18px' }}
        >
          {clampedValue.toFixed(0)}%
        </text>
      </svg>
    </div>
  );
};

export default GaugeChart;
