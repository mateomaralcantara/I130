import React from 'react';
import { useFormContext, FieldError, UseFormRegisterReturn } from 'react-hook-form';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    subtitle: string;
    tooltip?: string;
}

const baseInputClasses = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-uscis-blue focus:ring-1 focus:ring-uscis-blue sm:text-sm disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none transition-colors";
const errorInputClasses = "border-red-500 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500";

export const TextInput: React.FC<InputProps> = ({ label, name, subtitle, tooltip, ...rest }) => {
    const { register, formState: { errors } } = useFormContext();
    const error = errors[name] as FieldError;

    return (
        <div className="mb-4">
            <label htmlFor={name} className="block text-sm font-medium text-slate-700">
                {label}
                {tooltip && <span className="text-gray-400 ml-1" title={tooltip}>?</span>}
            </label>
            <p className="text-xs text-slate-500 mb-1">{subtitle}</p>
            <input
                id={name}
                {...register(name)}
                className={`${baseInputClasses} ${error ? errorInputClasses : ''}`}
                {...rest}
            />
            {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
        </div>
    );
};

export const DateInput: React.FC<InputProps> = (props) => {
    return <TextInput {...props} type="date" />;
};


interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    name: string;
    subtitle: string;
    options: { value: string | number; label: string }[];
}

export const SelectInput: React.FC<SelectInputProps> = ({ label, name, subtitle, options, ...rest }) => {
    const { register, formState: { errors } } = useFormContext();
    const error = errors[name] as FieldError;

    return (
        <div className="mb-4">
            <label htmlFor={name} className="block text-sm font-medium text-slate-700">{label}</label>
            <p className="text-xs text-slate-500 mb-1">{subtitle}</p>
            <select
                id={name}
                {...register(name)}
                className={`${baseInputClasses} ${error ? errorInputClasses : ''}`}
                {...rest}
            >
                <option value="">Seleccionar...</option>
                {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
        </div>
    );
};

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    subtitle?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, name, subtitle, ...rest }) => {
    const { register } = useFormContext();
    return (
        <div className="relative flex items-start mb-4">
            <div className="flex h-6 items-center">
                <input
                    id={name}
                    type="checkbox"
                    {...register(name)}
                    className="h-5 w-5 rounded border-slate-300 text-uscis-blue focus:ring-uscis-blue"
                    {...rest}
                />
            </div>
            <div className="ml-3 text-sm leading-6">
                <label htmlFor={name} className="font-medium text-slate-900">{label}</label>
                {subtitle && <p className="text-slate-500">{subtitle}</p>}
            </div>
        </div>
    );
};