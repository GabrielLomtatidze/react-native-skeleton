import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
/** true when the user turned on "Reduce Motion" in system settings */
export function useReduceMotion() {
    const [reduce, setReduce] = useState(false);
    useEffect(() => {
        let mounted = true;
        AccessibilityInfo.isReduceMotionEnabled?.()
            .then((value) => mounted && setReduce(value))
            .catch(() => { });
        const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', setReduce);
        return () => {
            mounted = false;
            sub?.remove?.();
        };
    }, []);
    return reduce;
}
