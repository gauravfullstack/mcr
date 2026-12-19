import { FormData } from "./page";


export const validateName = (value: string) => {
    if (!value.trim()) {
        return "Name is required";
    }

    const nameRegex = /^[a-zA-Z\s'-]+$/;

    if (!nameRegex.test(value)) {
        return 'Name can contain characters only.';
    }

    return ""
}

export const validateEmail = (value: string) => {
    if (!value.trim()) {
        return "Email is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Enter a valid email address";
    }

    return "";
};

export const validatePhone = (value: string) => {
    if (!value.trim()) {
        return "Phone number is required";
    }

    if (!/^\d{10}$/.test(value)) {
        return "Phone number must contain 10 digits";
    }

    return "";
};


export const validateStep01 = (data: FormData) => {
    return {
        name: validateName(data.name),
        email: validateEmail(data.email),
        phone: validatePhone(data.phone)
    };
};

export const validateStep02 = (data: FormData) => {
    return {
        fName: validateName(data.fName),
        fEmail: validateEmail(data.fEmail),
        fPhone: validatePhone(data.fPhone)
    };
}