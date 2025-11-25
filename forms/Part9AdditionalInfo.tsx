
import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { TextInput } from '../components/FormElements';
import { I130SpousePetition } from '../types';

const Part9AdditionalInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'additionalInfo.entries',
    });

    return (
        <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-md">
                 <p className="text-sm text-blue-800">Use este espacio si necesita proporcionar más información para la cual no había suficiente espacio en otras partes del formulario.</p>
                 <p className="text-xs text-blue-600 mt-1">Use this space to provide additional information for which there was not enough space elsewhere on the form.</p>
            </div>
            {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-md my-2 relative bg-white shadow-sm">
                    <h4 className="font-semibold text-gray-700">Entrada Adicional #{index + 1}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                         <TextInput label="Página" subtitle="Page Number" name={`additionalInfo.entries.${index}.page`} />
                         <TextInput label="Parte" subtitle="Part Number" name={`additionalInfo.entries.${index}.part`} />
                         <TextInput label="Ítem" subtitle="Item Number" name={`additionalInfo.entries.${index}.item`} />
                    </div>
                    <div className="mt-4">
                        <label htmlFor={`additionalInfo.entries.${index}.text`} className="block text-sm font-medium text-gray-700">Información</label>
                         <textarea
                            id={`additionalInfo.entries.${index}.text`}
                            {...control.register(`additionalInfo.entries.${index}.text`)}
                            rows={4}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                         />
                    </div>
                    <button type="button" onClick={() => remove(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-2xl">&times;</button>
                </div>
            ))}
            <button
                type="button"
                onClick={() => append({ page: '', part: '', item: '', text: '' })}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
            >
                Agregar Entrada
            </button>
        </div>
    );
};

export default Part9AdditionalInfo;
