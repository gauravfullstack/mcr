'use client';

import { useState } from "react";
import styles from "../Form.module.css";
import { FormData, Touched } from "../page";
import { validateStep02 } from "../validation";

type Props = {
    step: number
    data: FormData;
    touched: Touched;
    onChange: (field: keyof FormData, value: string)=> void;
}

export default function Step02({ step, data, onChange, touched }: Props) {



    const errors =  validateStep02(data);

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
                    {touched.fName && errors.fName && (
                        <p>{errors.fName}</p>
                    )}
                    <input
                        type="text"
                        value={data.fEmail}
                        onChange={(e) => onChange('fEmail', e.target.value)}
                        placeholder="Enter your fEmail here..."
                    />
                    {touched.fEmail && errors.fEmail && (
                        <p>{errors.fEmail}</p>
                    )}
                    <input
                        type="text"
                        value={data.fPhone}
                        onChange={(e) => onChange('fPhone', e.target.value)}
                        placeholder="Enter your fPhone here..."
                    />
                    {touched.fPhone && errors.fPhone && (
                        <p>{errors.fPhone}</p>
                    )}
                </div>
            )}
        </div>
    )
};

