import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useSecureState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadValue = async () => {
      try {
        const storedValue = await AsyncStorage.getItem(key);

        if (storedValue !== null) {
          setValue(JSON.parse(storedValue));
        }
      } catch (error) {
        console.error("Storage loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadValue();
  }, [key]);

  const updateValue = (newValue) => {
    setValue((previousValue) => {
      const updatedValue =
        typeof newValue === "function" ? newValue(previousValue) : newValue;

      AsyncStorage.setItem(key, JSON.stringify(updatedValue)).catch((error) =>
        console.error("Storage saving error:", error),
      );

      return updatedValue;
    });
  };

  return [value, updateValue, loading];
}
