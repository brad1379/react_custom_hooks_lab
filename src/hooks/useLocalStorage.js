import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {
    const storedValue = localStorage.getItem(key);

    let startingValue = initialValue;
    if (storedValue !== null) {
        startingValue = storedValue;
    }
    const [state, setState] = useState(startingValue);

    useEffect(() => {
        localStorage.setItem(key, state);
    }, [key, state]);

    return [state, setState];

}
