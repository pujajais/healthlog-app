import React from 'react';

interface BodyPart {
  id: string;
  label: string;
  x: number;
  y: number;
}

interface BodyModelProps {
  onSelectLocation: (part: { id: string; label: string }) => void;
}

export function BodyModel({ onSelectLocation }: BodyModelProps) {
  const bodyParts: BodyPart[] = [
    { id: 'head', label: 'Head & Neck', x: 50, y: 10 },
    { id: 'chest', label: 'Chest', x: 50, y: 30 },
    { id: 'abdomen', label: 'Abdomen', x: 50, y: 45 },
    { id: 'leftArm', label: 'Left Arm', x: 25, y: 35 },
    { id: 'rightArm', label: 'Right Arm', x: 75, y: 35 },
    { id: 'leftLeg', label: 'Left Leg', x: 40, y: 70 },
    { id: 'rightLeg', label: 'Right Leg', x: 60, y: 70 }
  ];

  return (
    <svg viewBox="0 0 100 100" className="w-full max-w-md mx-auto text-gray-700">
      {/* Simple body outline */}
      <ellipse cx="50" cy="15" rx="10" ry="12" fill="none" stroke="currentColor" />
      <rect x="40" y="25" width="20" height="30" fill="none" stroke="currentColor" />
      <line x1="40" y1="30" x2="20" y2="50" stroke="currentColor" />
      <line x1="60" y1="30" x2="80" y2="50" stroke="currentColor" />
      <line x1="45" y1="55" x2="40" y2="85" stroke="currentColor" />
      <line x1="55" y1="55" x2="60" y2="85" stroke="currentColor" />
      
      {/* Clickable areas */}
      {bodyParts.map((part) => (
        <circle
          key={part.id}
          cx={part.x}
          cy={part.y}
          r="5"
          fill="purple"
          opacity="0.5"
          className="cursor-pointer hover:opacity-100"
          onClick={() => onSelectLocation({ id: part.id, label: part.label })}
        />
      ))}
    </svg>
  );
}
