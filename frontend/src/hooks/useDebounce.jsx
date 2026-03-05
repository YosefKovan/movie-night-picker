import { useEffect } from "react";
import { useState } from "react";

function useDebounce(value, delay) {
  const [searchValue, setSearchValue] = useState(value);

  useEffect(() => {
    const timout = setTimeout(() => {
      setSearchValue(value);
    }, delay);

    return () => clearTimeout(timout);
  }, [value]);

  return searchValue;
}

export default useDebounce;