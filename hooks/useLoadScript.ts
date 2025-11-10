import { useEffect, useState } from 'react';

interface LoadScriptState {
  isLoaded: boolean;
  error: string | null;
}

export const useLoadScript = (src: string) => {
  const [state, setState] = useState<LoadScriptState>({
    isLoaded: false,
    error: null,
  });

  useEffect(() => {
    if (!src) {
      setState({ isLoaded: false, error: 'Script source is missing' });
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`,
    );

    if (existingScript) {
      if (existingScript.dataset.loaded === 'true') {
        setState({ isLoaded: true, error: null });
        return;
      }
    }

    const script = existingScript ?? document.createElement('script');
    script.src = src;
    script.async = true;

    const handleLoad = () => {
      script.dataset.loaded = 'true';
      setState({ isLoaded: true, error: null });
    };

    const handleError = () => {
      setState({
        isLoaded: false,
        error: `Failed to load script: ${src}`,
      });
    };

    script.addEventListener('load', handleLoad);
    script.addEventListener('error', handleError);

    if (!existingScript) {
      document.body.appendChild(script);
    }

    return () => {
      script.removeEventListener('load', handleLoad);
      script.removeEventListener('error', handleError);
    };
  }, [src]);

  return state;
};


