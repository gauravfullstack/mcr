'use client';

import styles from "../Form.module.css";
import { FormData, Touched } from "../page";

type Props = {
    step: number
    data: FormData;
    touched: Touched;
    onChange: (field: keyof FormData, value: string) => void;
}

export default function Step03({ step, data }: Props) {

    return (
        <div>
            {step === 3 && (
                <div className={styles.fields}>
                    <p>Preview your details before sharing.</p>

                    <span>Candidate Name: {data.name}</span>
                    <span>Candidate Email: {data.email}</span>
                    <span>Candidate Phone: {data.phone}</span>
                    <span>Father's Name: {data.fName}</span>
                    <span>Father's Email: {data.fEmail}</span>
                    <span>Father's Phone: {data.fPhone}</span>
                </div>
            )}
        </div>
    )
};

