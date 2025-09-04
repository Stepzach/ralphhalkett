
import React from 'react';

// This is a simple wrapper. For a real app, you might use a library like framer-motion.
// For now, we'll use CSS for a simple fade-in effect.

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="animate-fadeIn">
      {children}
    </div>
  );
};

// Add the animation to index.html or a global CSS file.
// Since we can't do that, let's inject a style tag.
const animationStyle = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fadeIn {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;

const StyleInjector: React.FC = () => {
    return <style>{animationStyle}</style>;
}

// A component that combines the wrapper and style injector
const AnimatedPageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <>
            <StyleInjector />
            <PageWrapper>{children}</PageWrapper>
        </>
    );
}


export default AnimatedPageWrapper;
