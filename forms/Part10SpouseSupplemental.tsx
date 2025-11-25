
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { TextInput, DateInput } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition } from '../types';

const FullNameFields: React.FC<{ basePath: string }> = ({ basePath }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TextInput label="Apellido" subtitle="Last Name" name={`${basePath}.lastName`} />
        <TextInput label="Nombre" subtitle="First Name" name={`${basePath}.firstName`} />
        <TextInput label="Segundo Nombre" subtitle="Middle Name" name={`${basePath}.middleName`} />
    </div>
);

const Part10SpouseSupplemental: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();

    // This is a simplified version. A full implementation would use useFieldArray for address and employment history.
    
    return (
        <div className="space-y-6">
            <div className="bg-indigo-50 p-4 rounded-md">
                 <p className="text-sm text-indigo-800">Esta sección recopila información adicional sobre el cónyuge beneficiario, similar al Formulario I-130A.</p>
                 <p className="text-xs text-indigo-600 mt-1">This section collects additional information about the beneficiary spouse, similar to Form I-130A.</p>
            </div>

            <FormSection title="Padres del Cónyuge Beneficiario">
                <p className="text-md font-semibold text-gray-600 mt-4 mb-2">Padre 1</p>
                <FullNameFields basePath="spouseSupplemental.parent1.fullName" />
                <DateInput label="Fecha de Nacimiento" subtitle="Date of Birth" name="spouseSupplemental.parent1.dob" />
                <TextInput label="País de Nacimiento" subtitle="Country of Birth" name="spouseSupplemental.parent1.countryOfBirth" />
                <TextInput label="Ciudad de Residencia" subtitle="City of Residence" name="spouseSupplemental.parent1.cityOfResidence" />
                <TextInput label="País de Residencia" subtitle="Country of Residence" name="spouseSupplemental.parent1.countryOfResidence" />
                
                <p className="text-md font-semibold text-gray-600 mt-6 mb-2">Padre 2</p>
                <FullNameFields basePath="spouseSupplemental.parent2.fullName" />
                <DateInput label="Fecha de Nacimiento" subtitle="Date of Birth" name="spouseSupplemental.parent2.dob" />
                <TextInput label="País de Nacimiento" subtitle="Country of Birth" name="spouseSupplemental.parent2.countryOfBirth" />
                <TextInput label="Ciudad de Residencia" subtitle="City of Residence" name="spouseSupplemental.parent2.cityOfResidence" />
                <TextInput label="País de Residencia" subtitle="Country of Residence" name="spouseSupplemental.parent2.countryOfResidence" />
            </FormSection>

            <FormSection title="Historial de Direcciones y Empleo (Últimos 5 años)">
                <p className="text-sm text-gray-700">
                    Por favor, use la sección de "Información Adicional" (Parte 9) para listar el historial de direcciones y empleo del cónyuge beneficiario de los últimos cinco años.
                    <br/>
                    <span className="text-xs text-gray-500">Please use the "Additional Information" section (Part 9) to list the beneficiary spouse's address and employment history for the last five years.</span>
                </p>
            </FormSection>
        </div>
    );
};

export default Part10SpouseSupplemental;
