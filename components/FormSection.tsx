import React from 'react';

interface FormSectionProps {
    title: string;
    children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, children }) => {
    return (
        <div className="my-8">
            <div className="border-b border-slate-200 pb-2 mb-6">
                <h3 className="text-lg font-semibold leading-6 text-slate-900">{title}</h3>
            </div>
            {children}
        </div>
    );
};

export default FormSection;