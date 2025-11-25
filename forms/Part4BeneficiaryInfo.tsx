
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { TextInput, DateInput, SelectInput, Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition } from '../types';

// Re-using components from Part 2 for consistency
const AddressFields: React.FC<{ basePath: string }> = ({ basePath }) => (
    <>
        <TextInput label="Calle y Número" subtitle="Street and Number" name={`${basePath}.street`} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SelectInput label="Tipo" subtitle="Type" name={`${basePath}.aptType`} options={[{ value: 'Apt', label: 'Apt' }, { value: 'Ste', label: 'Ste' }, { value: 'Flr', label: 'Flr' }]} />
            <TextInput label="Número" subtitle="Number" name={`${basePath}.aptNumber`} />
        </div>
        <TextInput label="Ciudad o Pueblo" subtitle="City or Town" name={`${basePath}.city`} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput label="Estado/Provincia" subtitle="State/Province" name={`${basePath}.state`} />
            <TextInput label="Código Postal" subtitle="ZIP Code" name={`${basePath}.zipCode`} />
        </div>
        <TextInput label="País" subtitle="Country" name={`${basePath}.country`} />
    </>
);

const FullNameFields: React.FC<{ basePath: string }> = ({ basePath }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TextInput label="Apellido" subtitle="Last Name" name={`${basePath}.lastName`} />
        <TextInput label="Nombre" subtitle="First Name" name={`${basePath}.firstName`} />
        <TextInput label="Segundo Nombre" subtitle="Middle Name" name={`${basePath}.middleName`} />
    </div>
);


const Part4BeneficiaryInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();

    const isCurrentlyInUS = useWatch({ control, name: 'beneficiary.isCurrentlyInUS' });
    const willAdjustStatus = useWatch({ control, name: 'beneficiary.willAdjustStatus' });
    const wasInImmigrationProceedings = useWatch({ control, name: 'beneficiary.wasInImmigrationProceedings' });

    return (
        <div className="space-y-6">
            <FormSection title="Identificadores del Beneficiario">
                <TextInput label="A-Number" subtitle="Alien Registration Number" name="beneficiary.aNumber" />
                <TextInput label="Número de Cuenta en Línea de USCIS" subtitle="USCIS Online Account Number" name="beneficiary.uscisOnlineAccountNumber" />
                <TextInput label="Número de Seguro Social de EE. UU." subtitle="U.S. Social Security Number" name="beneficiary.ssn" />
            </FormSection>

            <FormSection title="Nombre Completo Legal del Beneficiario">
                <FullNameFields basePath="beneficiary.fullName" />
            </FormSection>
            
            <FormSection title="Información Personal del Beneficiario">
                <DateInput label="Fecha de Nacimiento" subtitle="Date of Birth" name="beneficiary.dob" />
                <SelectInput label="Sexo" subtitle="Gender" name="beneficiary.gender" options={[{ value: 'Male', label: 'Masculino' }, { value: 'Female', label: 'Femenino' }]} />
                <TextInput label="Ciudad de Nacimiento" subtitle="City of Birth" name="beneficiary.cityOfBirth" />
                <TextInput label="País de Nacimiento" subtitle="Country of Birth" name="beneficiary.countryOfBirth" />
                <TextInput label="País de Ciudadanía" subtitle="Country of Citizenship" name="beneficiary.countryOfCitizenship" />
            </FormSection>
            
            <FormSection title="Dirección Física del Beneficiario">
                <AddressFields basePath="beneficiary.physicalAddress" />
            </FormSection>
            
            <FormSection title="Entrada y Estatus Migratorio en EE.UU.">
                <Checkbox label="El beneficiario está actualmente en los Estados Unidos" subtitle="The beneficiary is currently in the United States" name="beneficiary.isCurrentlyInUS" />
                {isCurrentlyInUS && (
                    <div className="mt-4 space-y-4 p-4 border-l-4 border-blue-200 bg-blue-50">
                        <TextInput label="Número de Formulario I-94" subtitle="Form I-94 Arrival-Departure Record Number" name="beneficiary.i94Number" />
                        <DateInput label="Fecha de la Última Entrada" subtitle="Date of Last Arrival" name="beneficiary.lastEntryDate" />
                        <TextInput label="Lugar de la Última Entrada a EE.UU." subtitle="Place of Last Arrival into the U.S." name="beneficiary.lastEntryPlace" />
                        <TextInput label="Clase de Admisión" subtitle="Class of Admission" name="beneficiary.classOfAdmission" />
                        <DateInput label="Fecha de Expiración de Estadía Autorizada" subtitle="Date Authorized Stay Expired/Expires" name="beneficiary.authorizedStayExpires" />
                    </div>
                )}
            </FormSection>

            <FormSection title="Procesamiento de Visa">
                 <Checkbox label="Si es elegible, el beneficiario solicitará el ajuste de estatus dentro de EE. UU." subtitle="If eligible, the beneficiary will apply for adjustment of status inside the U.S." name="beneficiary.willAdjustStatus" />
                {willAdjustStatus ? (
                    <TextInput label="Oficina de USCIS prevista" subtitle="Intended USCIS Office" name="beneficiary.uscisOffice" />
                ) : (
                    <div className="mt-4 space-y-4 p-4 border-l-4 border-green-200 bg-green-50">
                        <p className="text-sm font-medium">El beneficiario hará el proceso consular en el extranjero.</p>
                        <TextInput label="Ciudad del Consulado de EE.UU." subtitle="U.S. Consulate City" name="beneficiary.consulateCity" />
                        <TextInput label="País del Consulado de EE.UU." subtitle="U.S. Consulate Country" name="beneficiary.consulateCountry" />
                    </div>
                )}
            </FormSection>

             <FormSection title="Procedimientos Migratorios Previos">
                <Checkbox label="El beneficiario ha estado alguna vez en procedimientos de inmigración" subtitle="The beneficiary has ever been in immigration proceedings" name="beneficiary.wasInImmigrationProceedings" />
                {wasInImmigrationProceedings && (
                    <div className="mt-4 space-y-4 p-4 border-l-4 border-yellow-200 bg-yellow-50">
                        <TextInput label="Tipo de procedimiento" subtitle="Type of proceeding" name="beneficiary.proceedingsDetails.type" />
                        <TextInput label="Lugar" subtitle="Location" name="beneficiary.proceedingsDetails.place" />
                        <DateInput label="Fecha" subtitle="Date" name="beneficiary.proceedingsDetails.date" />
                    </div>
                )}
            </FormSection>
        </div>
    );
};

export default Part4BeneficiaryInfo;
