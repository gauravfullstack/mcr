'use client';

import { useState } from "react";
import styles from "../Form.module.css";
import { FormData, Touched } from "../page";
import { validateStep01 } from "../validation";

type Props = {
    step: number
    data: FormData;
    touched: Touched;
    onChange: (field: keyof FormData, value: string)=> void;
}

export default function Step01({ step, data, onChange, touched }: Props) {


    const errors =  validateStep01(data);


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
                    {touched.name && errors.name && (
                        <p>{errors.name}</p>
                    )}
                    <input
                        type="text"
                        value={data.email}
                        onChange={(e) => onChange('email', e.target.value)}
                        placeholder="Enter your email here..."
                    />
                    {touched.email && errors.email && (
                        <p>{errors.email}</p>
                    )}
                    <input
                        type="text"
                        value={data.phone}
                        onChange={(e) => onChange('phone', e.target.value)}
                        placeholder="Enter your phone here..."
                    />
                    {touched.phone && errors.phone && (
                        <p>{errors.phone}</p>
                    )}
                </div>
            )}
        </div>
    )
};

