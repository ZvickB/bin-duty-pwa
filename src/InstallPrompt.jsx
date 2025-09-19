import { useEffect, useState } from 'react';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showButton, setShowButton] = useState(false);
  const [isIosSafari, setIsIosSafari] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isIos && isSafari) setIsIosSafari(true);

    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowButton(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowButton(false);
  };

  if (isIosSafari) {
    return (
      <div style={{ padding: '10px', background: '#eee', textAlign: 'center' }}>
        📲 To install: tap <strong>Share</strong> → <strong>Add to Home Screen</strong>
      </div>
    );
  }

  if (showButton) {
    return (
      <button onClick={handleInstall} style={{ padding: '10px', margin: '10px' }}>
        Install App
      </button>
    );
  }
  return null;
}