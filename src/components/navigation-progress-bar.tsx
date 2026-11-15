'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export function NavigationProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  // When pathname or searchParams change, complete the progress bar
  useEffect(() => {
    if (visible) {
      const timer1 = setTimeout(() => setProgress(100), 0);
      const timer2 = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 350);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [pathname, searchParams, visible]);

  // Intercept click on internal links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Only handle internal links that are not new tabs or downloads
      if (
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        targetAttr !== '_blank' &&
        !target.hasAttribute('download')
      ) {
        const url = new URL(href, window.location.origin);
        // If clicking link to different page
        if (url.pathname !== window.location.pathname || url.search !== window.location.search) {
          setVisible(true);
          setProgress(25);
          setTimeout(() => setProgress(prev => (prev < 65 ? 65 : prev)), 150);
          setTimeout(() => setProgress(prev => (prev < 85 ? 85 : prev)), 400);
        }
      }
    };

    // Custom event listener for programmatic navigation
    const handleStartProgress = () => {
      setVisible(true);
      setProgress(30);
      setTimeout(() => setProgress(prev => (prev < 70 ? 70 : prev)), 200);
      setTimeout(() => setProgress(prev => (prev < 90 ? 90 : prev)), 600);
    };

    const handleStopProgress = () => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 350);
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('navigation-progress:start', handleStartProgress);
    window.addEventListener('navigation-progress:stop', handleStopProgress);

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('navigation-progress:start', handleStartProgress);
      window.removeEventListener('navigation-progress:stop', handleStopProgress);
    };
  }, []);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[99999] pointer-events-none transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      {/* Glow shadow and bar */}
      <div
        className="h-[3px] bg-gradient-to-r from-[#b0f032] via-[#d4ff6e] to-[#b0f032] transition-all duration-300 ease-out relative"
        style={{
          width: `${progress}%`,
          boxShadow: '0 0 12px #b0f032, 0 0 6px #b0f032',
        }}
      >
        {/* Leading edge pulse */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white/80 rounded-full blur-[3px]" />
      </div>
    </div>
  );
}

/** Helper function to start progress bar programmatically */
export function startNavigationProgress() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('navigation-progress:start'));
  }
}

/** Helper function to finish progress bar programmatically */
export function stopNavigationProgress() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('navigation-progress:stop'));
  }
}
