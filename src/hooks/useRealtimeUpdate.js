import { useEffect, useState } from "react";


export function useRealtimeUpdate({ dataSource, onUpdate, debounceMs = 350 }) {
  const [liveUpdateEnabled, setLiveUpdateEnabled] = useState(false);

  useEffect(() => {
    if (!dataSource?.subscribeLiveUpdate) return undefined;

    let debounceId;
    setLiveUpdateEnabled(true);

    const unsubscribe = dataSource.subscribeLiveUpdate(() => {
      clearTimeout(debounceId);
      debounceId = setTimeout(() => {
        onUpdate?.();
      }, debounceMs);
    });

    return () => {
      clearTimeout(debounceId);
      setLiveUpdateEnabled(false);
      unsubscribe?.();
    };
    
  }, [dataSource, debounceMs, onUpdate]);
  
  
  

  return { liveUpdateEnabled };
}
