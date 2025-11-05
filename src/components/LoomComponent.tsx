import React from 'react';
import { Rect, Text } from 'react-konva';
import type { Loom } from '../types/loom';

interface LoomComponentProps {
  loom: Loom;
  isSelected: boolean;
  onSelect: () => void;
  onDragEnd: (e: any) => void;
}

const LoomComponent: React.FC<LoomComponentProps> = ({
  loom,
  isSelected,
  onSelect,
  onDragEnd,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'working':
        return '#4CAF50'; // Yeşil
      case 'idle':
        return '#FFC107'; // Sarı
      case 'maintenance':
        return '#F44336'; // Kırmızı
      default:
        return '#9E9E9E'; // Gri
    }
  };

  return (
    <>
      <Rect
        x={loom.x}
        y={loom.y}
        width={loom.width}
        height={loom.height}
        fill={getStatusColor(loom.status)}
        stroke={isSelected ? '#2196F3' : '#000'}
        strokeWidth={isSelected ? 3 : 1}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={onDragEnd}
        cornerRadius={5}
      />
      <Text
        x={loom.x + 5}
        y={loom.y + 5}
        text={loom.name}
        fontSize={14}
        fontFamily="Arial"
        fill="#000"
        listening={false}
      />
    </>
  );
};

export default LoomComponent;