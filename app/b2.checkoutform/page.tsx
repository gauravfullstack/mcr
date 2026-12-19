'use client';

import { useState } from "react";
import styles from "./Form.module.css";
import Step01 from "./components/Step01";
import Step02 from "./components/Step02";
import Step03 from "./components/Step03";


export type FormData = {
  name: string;
  email: string;
  phone: string;
  fName: string;
  fEmail: string;
  fPhone: string;
};

export type Touched = {
  name: boolean;
  email: boolean;
  phone: boolean;
  fName: boolean;
  fEmail: boolean;
  fPhone: boolean;
}

export default function Checkoutform() {

  const [step, setStep] = useState<number>(1);


  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    fName: '',
    fEmail: '',
    fPhone: ''
  });

  const [touched, setTouched] = useState<Touched>({
    name: false,
    email: false,
    phone: false,
    fName: false,
    fEmail: false,
    fPhone: false
  });

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => (
      { ...prev, [field]: value }
    ));

    setTouched(prev => ({ ...prev, [field]: true }))
  };



  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Checkout Form</h1>

      <Step01 step={step} data={formData} onChange={handleChange} touched={touched} />


      <Step02 step={step} data={formData} onChange={handleChange} touched={touched} />


      <Step03 step={step} data={formData} onChange={handleChange} touched={touched} />


      <div className={styles.footer}>
        <button disabled={step === 1} onClick={() => setStep(prev => prev - 1)}>Back</button>
        <button disabled={step === 3} onClick={() => setStep(prev => prev + 1)}>Next</button>
      </div>

    </div>
  );
}


