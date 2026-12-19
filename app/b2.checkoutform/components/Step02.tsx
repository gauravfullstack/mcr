'use client';

import { useState } from "react";
import styles from "../Form.module.css";
import { FormData, Touched } from "../page";

type Props = {
    step: number
    data: FormData;
    touched: Touched;
    onChange: (field: keyof FormData, value: string)=> void;
}

export default function Step02({ step, data, onChange, touched }: Props) {



    const validateName = (value: string) => {
        if (!value.trim()) {
            return "FName is required";
        }

        const nameRegex = /^[a-zA-Z\s'-]+$/;

        if (!nameRegex.test(value)) {
            return 'FName can contain characters only.';
        }

        return ""
    }

    const validateEmail = (value: string) => {
        if (!value.trim()) {
            return "FEmail is required";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Enter a valid Femail address";
        }

        return "";
    };

    const validatePhone = (value: string) => {
        if (!value.trim()) {
            return "FPhone number is required";
        }

        if (!/^\d{10}$/.test(value)) {
            return "FPhone number must contain 10 digits";
        }

        return "";
    };

    const nameError = validateName(data.fName);
    const emailError = validateEmail(data.fEmail);
    const phoneError = validatePhone(data.fPhone);

    const isValid = !nameError && !emailError && !phoneError;

    return (
        <div>
            {step === 2 && (
                <div className={styles.fields}>
                    <input
                        type="text"
                        value={data.fName}
                        onChange={(e) => onChange('fName', e.target.value)}
                        placeholder="Enter your fName here..."
                    />
                    {touched.fName && nameError && (
                        <p>{nameError}</p>
                    )}
                    <input
                        type="text"
                        value={data.fEmail}
                        onChange={(e) => onChange('fEmail', e.target.value)}
                        placeholder="Enter your fEmail here..."
                    />
                    {touched.fEmail && emailError && (
                        <p>{emailError}</p>
                    )}
                    <input
                        type="text"
                        value={data.fPhone}
                        onChange={(e) => onChange('fPhone', e.target.value)}
                        placeholder="Enter your fPhone here..."
                    />
                    {touched.fPhone && phoneError && (
                        <p>{phoneError}</p>
                    )}
                </div>
            )}
        </div>
    )
};

