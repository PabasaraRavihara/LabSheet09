import React from 'react';

interface BannerProps {
  children: React.ReactNode;
}

const Banner: React.FC<BannerProps> = ({ children }) => {
  return (
    <div className="p-4 mb-4 bg-light rounded-3 text-center border">
      <div className="container-fluid py-2">
        {children}
      </div>
    </div>
  );
};

export default Banner;