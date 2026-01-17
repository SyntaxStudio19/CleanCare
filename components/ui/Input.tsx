import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, type = "text", id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-[var(--navy-primary)] mb-2"
                    >
                        {label}
                        {props.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    type={type}
                    className={cn(
                        "w-full px-4 py-3 rounded-lg border-2 transition-all duration-200",
                        "bg-white text-[var(--navy-primary)] placeholder:text-[var(--gray-medium)]",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--blue-accent)] focus:border-transparent",
                        error
                            ? "border-red-500 focus:ring-red-500"
                            : "border-[var(--gray-light)] hover:border-[var(--blue-accent)]",
                        "disabled:bg-[var(--off-white)] disabled:cursor-not-allowed",
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className="mt-1 text-sm text-red-500">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1 text-sm text-[var(--gray-medium)]">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
    showCharCount?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, helperText, showCharCount, id, maxLength, value, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
        const currentLength = typeof value === "string" ? value.length : 0;

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-[var(--navy-primary)] mb-2"
                    >
                        {label}
                        {props.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <textarea
                    ref={ref}
                    id={inputId}
                    maxLength={maxLength}
                    value={value}
                    className={cn(
                        "w-full px-4 py-3 rounded-lg border-2 transition-all duration-200 resize-none",
                        "bg-white text-[var(--navy-primary)] placeholder:text-[var(--gray-medium)]",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--blue-accent)] focus:border-transparent",
                        error
                            ? "border-red-500 focus:ring-red-500"
                            : "border-[var(--gray-light)] hover:border-[var(--blue-accent)]",
                        "disabled:bg-[var(--off-white)] disabled:cursor-not-allowed",
                        className
                    )}
                    {...props}
                />
                <div className="flex justify-between items-center mt-1">
                    <div className="flex-1">
                        {error && <p className="text-sm text-red-500">{error}</p>}
                        {helperText && !error && <p className="text-sm text-[var(--gray-medium)]">{helperText}</p>}
                    </div>
                    {showCharCount && maxLength && (
                        <p className="text-sm text-[var(--gray-medium)] ml-2">
                            {currentLength}/{maxLength}
                        </p>
                    )}
                </div>
            </div>
        );
    }
);

Textarea.displayName = "Textarea";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    options: { value: string; label: string }[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, helperText, options, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-[var(--navy-primary)] mb-2"
                    >
                        {label}
                        {props.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <select
                    ref={ref}
                    id={inputId}
                    className={cn(
                        "w-full px-4 py-3 rounded-lg border-2 transition-all duration-200",
                        "bg-white text-[var(--navy-primary)] cursor-pointer",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--blue-accent)] focus:border-transparent",
                        error
                            ? "border-red-500 focus:ring-red-500"
                            : "border-[var(--gray-light)] hover:border-[var(--blue-accent)]",
                        "disabled:bg-[var(--off-white)] disabled:cursor-not-allowed",
                        className
                    )}
                    {...props}
                >
                    <option value="">Select an option</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                {error && (
                    <p className="mt-1 text-sm text-red-500">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1 text-sm text-[var(--gray-medium)]">{helperText}</p>
                )}
            </div>
        );
    }
);

Select.displayName = "Select";

export { Input, Textarea, Select };
