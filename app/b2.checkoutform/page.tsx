'use client';

import { useState } from "react";
import styles from "./Form.module.css";


export type FormData = {
  name: string;
  email: string;
  phone: string;
  fName: string;
  fEmail: string;
  fPhone: string;
};

export default function Checkoutform() {

  const [step, setStep] = useState<number>(1);
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
  });

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    fName: '',
    fEmail: '',
    fPhone: ''
  });

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => (
      { ...prev, [field]: value }
    ));

    setTouched(prev => ({ ...prev, [field]: true }))
  };

  const validateName = (value: string) => {
    if (!value.trim()) {
      return "Name is required";
    }

    const nameRegex = /^[a-zA-Z\s'-]+$/;

    if (!nameRegex.test(value)) {
      return 'Name can contain characters only.';
    }

    return ""
  }

  const validateEmail = (value: string) => {
    if (!value.trim()) {
      return "Email is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter a valid email address";
    }

    return "";
  };

  const validatePhone = (value: string) => {
    if (!value.trim()) {
      return "Phone number is required";
    }

    if (!/^\d{10}$/.test(value)) {
      return "Phone number must contain 10 digits";
    }

    return "";
  };



  const nameError = validateName(formData.name);
  const emailError = validateEmail(formData.email);
  const phoneError = validatePhone(formData.phone);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Checkout Form</h1>


      {step === 1 && (
        <div className={styles.fields}>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Enter your name here..."
          />
          {touched.name && nameError && (
            <span>{nameError}</span>
          )}
          <input
            type="text"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="Enter your email here..."
          />
           {touched.email && emailError && (
            <span>{emailError}</span>
          )}
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="Enter your phone here..."
          />
           {touched.phone && phoneError && (
            <span>{phoneError}</span>
          )}
        </div>
      )}


      {step === 2 && (
        <div className={styles.fields}>
          <input
            type="text"
            value={formData.fName}
            onChange={(e) => handleChange('fName', e.target.value)}
            placeholder="Enter your father's name here..."
          />
          <input
            type="text"
            value={formData.fEmail}
            onChange={(e) => handleChange('fEmail', e.target.value)}
            placeholder="Enter your father's email here..."
          />
          <input
            type="text"
            value={formData.fPhone}
            onChange={(e) => handleChange('fPhone', e.target.value)}
            placeholder="Enter your father's phone here..."
          />
        </div>
      )}


      {step === 3 && (
        <div className={styles.fields}>
          <p>Preview your details before sharing.</p>

          <span>Candidate Name: {formData.name}</span>
          <span>Candidate Email: {formData.email}</span>
          <span>Candidate Phone: {formData.phone}</span>
          <span>Father's Name: {formData.fName}</span>
          <span>Father's Email: {formData.fEmail}</span>
          <span>Father's Phone: {formData.fPhone}</span>
        </div>
      )}


      <div className={styles.footer}>
        <button onClick={() => setStep(prev => prev - 1)}>Back</button>
        <button onClick={() => setStep(prev => prev + 1)}>Next</button>
      </div>

    </div>
  );
}


