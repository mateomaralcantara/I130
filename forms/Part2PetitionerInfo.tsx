
import React from 'react';
import { useFormContext, useFieldArray, useWatch } from 'react-hook-form';
import { TextInput, DateInput, SelectInput, Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition, OtherName } from '../types';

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

const Part2PetitionerInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();

    const { fields: otherNamesFields, append: appendOtherName, remove: removeOtherName } = useFieldArray({ control, name: "petitioner.otherNames" });
    const { fields: prevMarriagesFields, append: appendPrevMarriage, remove: removePrevMarriage } = useFieldArray({ control, name: "petitioner.previousMarriages" });

    const hasOtherNames = useWatch({ control, name: 'petitioner.hasOtherNames' });
    const isMailingAddressSame = useWatch({ control, name: 'petitioner.isMailingAddressSame' });
    const hasPreviousMarriages = useWatch({ control, name: 'petitioner.hasPreviousMarriages' });

    return (
        <div className="space-y-6">
            <FormSection title="Identificadores">
                <TextInput label="Número de Registro de Extranjero (A-Number)" subtitle="Alien Registration Number (A-Number)" name="petitioner.aNumber" tooltip="Generalmente empieza con 'A' seguido de 8 o 9 dígitos." />
                <TextInput label="Número de Cuenta en Línea de USCIS" subtitle="USCIS Online Account Number" name="petitioner.uscisOnlineAccountNumber" />
                <TextInput label="Número de Seguro Social de EE. UU." subtitle="U.S. Social Security Number" name="petitioner.ssn" />
            </FormSection>

            <FormSection title="Nombre Completo Legal">
                <FullNameFields basePath="petitioner.fullName" />
            </FormSection>

            <FormSection title="Otros Nombres Usados">
                <Checkbox label="He usado otros nombres" subtitle="I have used other names" name="petitioner.hasOtherNames" />
                {hasOtherNames && (
                    <div>
                        {otherNamesFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md my-2 relative">
                                <SelectInput
                                    label="Tipo de Nombre" subtitle="Name Type"
                                    name={`petitioner.otherNames.${index}.type`}
                                    options={[{ value: 'maiden', label: 'Nombre de Soltera' }, { value: 'alias', label: 'Alias' }, { value: 'other', label: 'Otro' }]}
                                />
                                <FullNameFields basePath={`petitioner.otherNames.${index}.fullName`} />
                                <button type="button" onClick={() => removeOtherName(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">&times;</button>
                            </div>
                        ))}
                        <button type="button" onClick={() => appendOtherName({ type: 'alias', fullName: { lastName: '', firstName: '', middleName: '' } })} className="mt-2 text-sm text-blue-600 hover:text-blue-800">Agregar nombre</button>
                    </div>
                )}
            </FormSection>
            
            <FormSection title="Información Personal">
                <DateInput label="Fecha de Nacimiento" subtitle="Date of Birth" name="petitioner.dob" />
                <TextInput label="Ciudad/Pueblo de Nacimiento" subtitle="City/Town of Birth" name="petitioner.cityOfBirth" />
                <TextInput label="Estado/Provincia de Nacimiento" subtitle="State/Province of Birth" name="petitioner.stateOfBirth" />
                <TextInput label="País de Nacimiento" subtitle="Country of Birth" name="petitioner.countryOfBirth" />
                <TextInput label="País de Ciudadanía" subtitle="Country of Citizenship" name="petitioner.countryOfCitizenship" />
            </FormSection>

            <FormSection title="Dirección Física">
                <AddressFields basePath="petitioner.physicalAddress" />
            </FormSection>

            <FormSection title="Dirección Postal">
                <Checkbox label="Mi dirección postal es la misma que mi dirección física." subtitle="My mailing address is the same as my physical address." name="petitioner.isMailingAddressSame" />
                {!isMailingAddressSame && <AddressFields basePath="petitioner.mailingAddress" />}
            </FormSection>

             <FormSection title="Historial Marital">
                <SelectInput label="Estado Civil Actual" subtitle="Current Marital Status" name="petitioner.maritalStatus" options={[{ value: 'Married', label: 'Casado(a)' }, { value: 'Single', label: 'Soltero(a)' }, { value: 'Divorced', label: 'Divorciado(a)' }, { value: 'Widowed', label: 'Viudo(a)' }]}/>
                <DateInput label="Fecha del Matrimonio Actual" subtitle="Date of Current Marriage" name="petitioner.currentMarriageDate" />
                <p className="text-sm font-medium text-gray-700 mt-4">Lugar del Matrimonio Actual / Place of Current Marriage</p>
                <TextInput label="Ciudad" subtitle="City" name="petitioner.placeOfCurrentMarriage.city" />
                <TextInput label="Estado/Provincia" subtitle="State/Province" name="petitioner.placeOfCurrentMarriage.state" />
                <TextInput label="País" subtitle="Country" name="petitioner.placeOfCurrentMarriage.country" />
                 <Checkbox label="He tenido matrimonios previos" subtitle="I have had previous marriages" name="petitioner.hasPreviousMarriages" />
                 {hasPreviousMarriages && (
                     <div>
                        {prevMarriagesFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md my-2 relative">
                                <p className="font-semibold mb-2">Matrimonio Previo #{index + 1}</p>
                                <FullNameFields basePath={`petitioner.previousMarriages.${index}.spouseFullName`} />
                                <DateInput label="Fecha de Inicio del Matrimonio" subtitle="Marriage Start Date" name={`petitioner.previousMarriages.${index}.marriageStartDate`} />
                                <DateInput label="Fecha de Fin del Matrimonio" subtitle="Marriage End Date" name={`petitioner.previousMarriages.${index}.marriageEndDate`} />
                                <button type="button" onClick={() => removePrevMarriage(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">&times;</button>
                            </div>
                        ))}
                        <button type="button" onClick={() => appendPrevMarriage({ spouseFullName: { lastName: '', firstName: '', middleName: ''}, marriageStartDate: '', marriageEndDate: '', marriageEndReason: '', placeOfMarriage: { city: '', state: '', country: '' }})} className="mt-2 text-sm text-blue-600 hover:text-blue-800">Agregar matrimonio previo</button>
                    </div>
                 )}
            </FormSection>
        </div>
    );
};

export default Part2PetitionerInfo;

