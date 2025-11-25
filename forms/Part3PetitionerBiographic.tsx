
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { SelectInput, TextInput, Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { Ethnicity, Race, EyeColor, HairColor } from '../types';

const Part3PetitionerBiographic: React.FC = () => {
    const { register } = useFormContext();
    const races = Object.values(Race);

    return (
        <div className="space-y-6">
            <FormSection title="Etnicidad y Raza">
                <SelectInput
                    label="Etnicidad"
                    subtitle="Ethnicity"
                    name="petitionerBiographic.ethnicity"
                    options={[
                        { value: Ethnicity.HISPANIC_LATINO, label: 'Hispano o Latino' },
                        { value: Ethnicity.NOT_HISPANIC_LATINO, label: 'No Hispano o Latino' },
                    ]}
                />
                <div>
                    <label className="block text-sm font-medium text-gray-700">Raza (seleccione todas las que apliquen)</label>
                    <p className="text-xs text-gray-500 mb-1">Race (select all that apply)</p>
                    <div className="mt-2 space-y-2">
                        {races.map((race, index) => (
                           <div key={race} className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input
                                        id={`race-${index}`}
                                        type="checkbox"
                                        value={race}
                                        {...register("petitionerBiographic.race")}
                                        className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                                    />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor={`race-${index}`} className="font-medium text-gray-700">{race}</label>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </FormSection>

            <FormSection title="Descripción Física">
                <div className="grid grid-cols-2 gap-4">
                    <TextInput label="Estatura (Pies)" subtitle="Height (Feet)" name="petitionerBiographic.height.feet" type="number" />
                    <TextInput label="Estatura (Pulgadas)" subtitle="Height (Inches)" name="petitionerBiographic.height.inches" type="number" />
                </div>
                <TextInput label="Peso (en libras)" subtitle="Weight (in pounds)" name="petitionerBiographic.weight" type="number" />
                <SelectInput
                    label="Color de Ojos"
                    subtitle="Eye Color"
                    name="petitionerBiographic.eyeColor"
                    options={Object.values(EyeColor).map(c => ({ value: c, label: c }))}
                />
                <SelectInput
                    label="Color de Cabello"
                    subtitle="Hair Color"
                    name="petitionerBiographic.hairColor"
                    options={Object.values(HairColor).map(c => ({ value: c, label: c }))}
                />
            </FormSection>
        </div>
    );
};

export default Part3PetitionerBiographic;
