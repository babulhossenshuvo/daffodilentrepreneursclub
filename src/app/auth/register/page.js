
"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { cn } from "@/components/common/Button";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/forms/Input";

// Validation Schema
const registerSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email").refine(
        (val) => val.endsWith("@diu.edu.bd"),
        { message: "Must use a valid @diu.edu.bd student email" }
    ),
    studentId: z.string().min(3, "Student ID is required"),
    department: z.string().min(2, "Department is required"),
    phone: z.string().min(11, "rnvalid phone number"),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Must contain at least 1 uppercase letter")
        .regex(/[0-9]/, "Must contain at least 1 number")
        .regex(/[^A-Za-z0-9]/, "Must contain at least 1 special character"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export default function RegisterPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError("");

        try {
            alert("Registration successful! Please check your email to verify your account.");
            router.push("/auth/login");
        } catch (error) {
            console.error(error);
            alert("Registration failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
                <p className="text-muted-foreground">
                    Enter your details below to create your account
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                    label="Full Name"
                    placeholder="John Doe"
                    error={errors.fullName}
                    {...register("fullName")}
                />

                <Input
                    label="DIU Email"
                    placeholder="student@diu.edu.bd"
                    type="email"
                    error={errors.email}
                    {...register("email")}
                />

                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Student ID"
                        placeholder="XXX-XX-XXXX"
                        error={errors.studentId}
                        {...register("studentId")}
                    />
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Department</label>
                        <select
                            className={cn(
                                "flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
                                errors.department && "border-red-500"
                            )}
                            {...register("department")}
                        >
                            <option value="">Select Dept</option>
                            <option value="CSE">CSE</option>
                            <option value="SWE">SWE</option>
                            <option value="EEE">EEE</option>
                            <option value="BBA">BBA</option>
                            <option value="English">English</option>
                            <option value="Law">Law</option>
                        </select>
                        {errors.department && (
                            <p className="text-xs text-red-500 font-medium">{errors.department.message}</p>
                        )}
                    </div>
                </div>

                <Input
                    label="Phone Number"
                    placeholder="+880 1XXX XXXXXX"
                    error={errors.phone}
                    {...register("phone")}
                />

                <div className="relative">
                    <Input
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        error={errors.password}
                        {...register("password")}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>

                <Input
                    label="Confirm Password"
                    type="password"
                    error={errors.confirmPassword}
                    {...register("confirmPassword")}
                />

                <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-black font-semibold mt-4"
                    isLoading={isLoading}
                >
                    Sign Up
                </Button>
            </form>

            <div className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link href="/auth/login" className="font-semibold text-primary hover:underline">
                    Sign in
                </Link>
            </div>
        </div>
    );
}
