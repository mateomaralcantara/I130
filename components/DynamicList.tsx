import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { I130SpousePetition } from '../types';

interface DynamicListProps {
    name: any;
    legend: string;
    renderItem: (index: number) => React.ReactNode;
    newItem: object;
    addButtonText?: string;
}

const RemoveButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
     <button type="button" onClick={onClick} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
    </button>
);


const DynamicList: React.FC<DynamicListProps> = ({ name, legend, renderItem, newItem, addButtonText = "Agregar Otro" }) => {
    const { control } = useFormContext<I130SpousePetition>();
    const { fields, append, remove } = useFieldArray({
        control,
        name,
    });

    return (
        <fieldset className="my-6">
            <legend className="text-lg font-semibold text-slate-900 px-2">{legend}</legend>
            <div className="mt-4 space-y-4">
                {fields.map((item, index) => (
                    <div key={item.id} className="relative p-6 bg-slate-50 rounded-lg border border-slate-200">
                        {renderItem(index)}
                        <RemoveButton onClick={() => remove(index)} />
                    </div>
                ))}
            </div>
            <button
                type="button"
                onClick={() => append(newItem)}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-uscis-blue rounded-md hover:bg-uscis-blue-dark"
            >
                {addButtonText}
            </button>
        </fieldset>
    );
};

export default DynamicList;