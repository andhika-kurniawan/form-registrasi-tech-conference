import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

const validatePassword = (value) => {
    if (value.length < 8) return false;
    if (!/\d/.test(value)) return false;
    if (!/[!@#$%^&*]/.test(value)) return false;
    return true;
};

const MyFormComponent = () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedName, setSubmittedName] = useState("");

    useEffect(() => {
        if (isSubmitted === true) {
            const timeout = setTimeout(() => {
                setIsSubmitted(false);
            }, 3000); // Reset after 3 seconds
            return () => clearTimeout(timeout);
        }
    }, [isSubmitted]);

    const onSubmit = data => {
        console.log(data);
        setSubmittedName(data.fullName);
        setIsSubmitted(true);
        // Scroll to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="registration-form">
            {isSubmitted && (
                <div className="success-message">
                    Registrasi Berhasil, {submittedName}!
                </div>
            )}
            <div className="form-group">
                <label htmlFor="fullName">Nama Lengkap:</label>
                <input
                    type="text"
                    id="fullName"
                    {...register('fullName', { 
                        required: "Nama lengkap wajib diisi" 
                    })}
                />
                {errors.fullName && <span className="error">{errors.fullName.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    {...register('username', {
                        required: "Username wajib diisi",
                        minLength: {
                            value: 6,
                            message: "Username minimal 6 karakter"
                        },
                        maxLength: {
                            value: 20,
                            message: "Username maksimal 20 karakter"
                        }
                    })}
                />
                {errors.username && <span className="error">{errors.username.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    {...register('email', {
                        required: "Email wajib diisi",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Format email tidak valid"
                        }
                    })}
                />
                {errors.email && <span className="error">{errors.email.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    {...register('password', {
                        required: "Password wajib diisi",
                        validate: (value) => 
                            validatePassword(value) || 
                            "Password harus 8+ karakter, mengandung angka & simbol"
                    })}
                />
                {errors.password && <span className="error">{errors.password.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="age">Umur:</label>
                <input
                    type="number"
                    id="age"
                    {...register('age', {
                        required: "Umur wajib diisi",
                        min: {
                            value: 18,
                            message: "Peserta harus berusia antara 18 dan 100 tahun"
                        },
                        max: {
                            value: 100,
                            message: "Peserta harus berusia antara 18 dan 100 tahun"
                        }
                    })}
                />
                {errors.age && <span className="error">{errors.age.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="ticketType">Tipe Tiket:</label>
                <select
                    id="ticketType"
                    {...register('ticketType', {
                        required: "Anda harus memilih tipe tiket"
                    })}
                >
                    <option value="">-- Pilih Tipe Tiket --</option>
                    <option value="general">General Access</option>
                    <option value="vip">VIP</option>
                    <option value="student">Student</option>
                </select>
                {errors.ticketType && <span className="error">{errors.ticketType.message}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="websiteUrl">Situs Web Pribadi:</label>
                <input
                    type="url"
                    id="websiteUrl"
                    {...register('websiteUrl', {
                        pattern: {
                            value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
                            message: "Format URL tidak valid"
                        }
                    })}
                />
                {errors.websiteUrl && <span className="error">{errors.websiteUrl.message}</span>}
            </div>

            <div className="form-group checkbox">
                <label>
                    <input
                        type="checkbox"
                        {...register('agreeToTerms', {
                            required: "Anda harus menyetujui syarat dan ketentuan"
                        })}
                    />
                    Setuju dengan Syarat & Ketentuan
                </label>
                {errors.agreeToTerms && <span className="error">{errors.agreeToTerms.message}</span>}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
}

export default MyFormComponent;