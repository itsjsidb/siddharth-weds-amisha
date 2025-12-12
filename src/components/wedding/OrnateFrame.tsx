import { ReactNode } from "react";

interface OrnateFrameProps {
  children: ReactNode;
  className?: string;
}

const OrnateFrame = ({ children, className = "" }: OrnateFrameProps) => {
  return (
    <div className={`relative ${className}`}>
      {/* Corner decorations */}
      <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-secondary rounded-tl-lg" />
      <div className="absolute -top-3 -right-3 w-12 h-12 border-t-4 border-r-4 border-secondary rounded-tr-lg" />
      <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-4 border-l-4 border-secondary rounded-bl-lg" />
      <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-secondary rounded-br-lg" />
      
      {/* Inner content */}
      <div className="relative bg-card/80 backdrop-blur-sm p-6 md:p-8 border-2 border-secondary/40">
        {children}
      </div>
    </div>
  );
};

export default OrnateFrame;
