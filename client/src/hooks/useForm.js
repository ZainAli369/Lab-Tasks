import { useState } from 'react';

/** Tiny form helper: keeps values in one object and gives a shared onChange */
export default function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  return { values, handleChange, setValues };
}
