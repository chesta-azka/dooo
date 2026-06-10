import React from 'react';
import Image from 'next/image';

const seedMap: Record<string, string> = {
  curly: 'Felix',
  cap: 'Aneka',
  bob: 'Luna',
  default: 'Jasper',
};

export const DoodleAvatar = ({
  style = 'default',
  size = 'md',
  className = '',
}: {
  style?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) => {
  const sizeMap = {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  };
  
  const dim = sizeMap[size] || 48;
  const seed = seedMap[style] || style || 'Jasper';
  const url = `https://api.dicebear.com/9.x/micah/svg?seed=${seed}&backgroundColor=transparent`;

  return (
    <div className={`relative flex-shrink-0 ${className}`} style={{ width: dim, height: dim }}>
      <img
        src={url}
        alt={`Avatar ${style}`}
        width={dim}
        height={dim}
        className="rounded-full object-cover w-full h-full"
      />
    </div>
  );
};
