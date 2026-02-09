import React from 'react';

const GaugeChart = ({ value, target = 85, size = 200 }) => {
  // Clamp value between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);
  const clampedTarget = Math.min(Math.max(target, 0), 100);
  
  // Calculate angles (180 degree arc, from left to right)
  // 0% = -90deg (left), 100% = 90deg (right)
  const valueAngle = -90 + (clampedValue / 100) * 180;
  const targetAngle = -90 + (clampedTarget / 100) * 180;
  
  const centerX = size / 2;
  const centerY = size / 2 + 10;
  const radius = size / 2 - 20;
  const innerRadius = radius * 0.6;
  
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
  
  // Zone angles (0% = -90, 50% = 0, 75% = 45, 100% = 90)
  const zones = [
    { start: -90, end: 0, color: '#EF4444' },      // Red: 0-50%
    { start: 0, end: 45, color: '#F59E0B' },       // Yellow: 50-75%
    { start: 45, end: 90, color: '#22C55E' }       // Green: 75-100%
  ];
  
  // Tick marks
  const ticks = [0, 25, 50, 75, 100];
  
  // Needle path
  const needleLength = radius - 5;
  const needleEnd = polarToCartesian(valueAngle, needleLength);
  const needleBase1 = polarToCartesian(valueAngle - 90, 6);
  const needleBase2 = polarToCartesian(valueAngle + 90, 6);
  
  // Target marker
  const targetOuter = polarToCartesian(targetAngle, radius + 5);
  const targetInner = polarToCartesian(targetAngle, innerRadius - 5);
  
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 50} viewBox={`0 0 ${size} ${size / 2 + 50}`}>
        {/* Gauge arcs */}
        {zones.map((zone, index) => (
          <path
            key={index}
            d={createArc(zone.start, zone.end, radius, innerRadius)}
            fill={zone.color}
            opacity={0.9}
          />
        ))}
        
        {/* Tick marks and labels */}
        {ticks.map((tick) => {
          const angle = -90 + (tick / 100) * 180;
          const outerPoint = polarToCartesian(angle, radius + 2);
          const innerPoint = polarToCartesian(angle, radius - 5);
          const labelPoint = polarToCartesian(angle, radius + 18);
          
          return (
            <g key={tick}>
              <line
                x1={innerPoint.x}
                y1={innerPoint.y}
                x2={outerPoint.x}
                y2={outerPoint.y}
                stroke="#333"
                strokeWidth={2}
              />
              <text
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-medium fill-neutral-600"
                style={{ fontSize: '11px' }}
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
        <polygon
          points={`
            ${targetOuter.x},${targetOuter.y}
            ${targetOuter.x - 6},${targetOuter.y - 10}
            ${targetOuter.x + 6},${targetOuter.y - 10}
          `}
          fill="#EF4444"
          transform={`rotate(${targetAngle + 90}, ${targetOuter.x}, ${targetOuter.y})`}
        />
        
        {/* Target label */}
        <text
          x={targetOuter.x + 25}
          y={targetOuter.y - 5}
          className="text-xs font-semibold fill-red-500"
          style={{ fontSize: '12px' }}
        >
          Target
        </text>
        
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
          r={8}
          fill="#1F2937"
        />
        
        {/* Value display */}
        <text
          x={centerX}
          y={centerY + 35}
          textAnchor="middle"
          className="font-mono font-bold fill-neutral-800"
          style={{ fontSize: '24px' }}
        >
          {clampedValue.toFixed(0)}%
        </text>
      </svg>
    </div>
  );
};

export default GaugeChart;
