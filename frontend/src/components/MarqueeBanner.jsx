import React from 'react';

const MarqueeBanner = () => {
  const items = [
    'NEW SEASON',
    '%20 DISCOUNT',
    'NEW SEASON',
    '%20 DISCOUNT',
    'NEW SEASON',
    '%20 DISCOUNT',
    'NEW SEASON',
    '%20 DISCOUNT',
  ];

  return (
    <div className="bg-[#E8FF5A] py-3 overflow-hidden">
      <div className="marquee flex whitespace-nowrap">
        <div className="marquee-content flex items-center animate-marquee">
          {items.map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="text-black font-semibold text-sm mx-4">{item}</span>
              <span className="text-black mx-4">*</span>
            </div>
          ))}
          {items.map((item, index) => (
            <div key={`dup-${index}`} className="flex items-center">
              <span className="text-black font-semibold text-sm mx-4">{item}</span>
              <span className="text-black mx-4">*</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeBanner;
