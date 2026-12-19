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

export default function Step01({ step, data, onChange, touched }: Props) {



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

    const nameError = validateName(data.name);
    const emailError = validateEmail(data.email);
    const phoneError = validatePhone(data.phone);

    const isValid = !nameError && !emailError && !phoneError;

    return (
        <div>
            {step === 1 && (
                <div className={styles.fields}>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => onChange('name', e.target.value)}
                        placeholder="Enter your name here..."
                    />
                    {touched.name && nameError && (
                        <p>{nameError}</p>
                    )}
                    <input
                        type="text"
                        value={data.email}
                        onChange={(e) => onChange('email', e.target.value)}
                        placeholder="Enter your email here..."
                    />
                    {touched.email && emailError && (
                        <p>{emailError}</p>
                    )}
                    <input
                        type="text"
                        value={data.phone}
                        onChange={(e) => onChange('phone', e.target.value)}
                        placeholder="Enter your phone here..."
                    />
                    {touched.phone && phoneError && (
                        <p>{phoneError}</p>
                    )}
                </div>
            )}
        </div>
    )
};

