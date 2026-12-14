import { useEffect, useState } from 'react';
import getData from './getData.js';

export default function useApiData(endpoint) {
  const [result, setResult] = useState({ data: null, error: false });

  useEffect(() => {
    const request = new AbortController();
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(12000)]);
    getData(endpoint, signal).then(
      (data) => {
        if (!request.signal.aborted) setResult({ data, error: false });
      },
      () => {
        if (!request.signal.aborted) setResult({ data: null, error: true });
      }
    );
    return () => request.abort();
  }, [endpoint]);

  return result;
}
