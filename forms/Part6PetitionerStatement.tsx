
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { TextInput, DateInput, Checkbox, SelectInput } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { PetitionerStatementType, I130SpousePetition } from '../types';

const Part6PetitionerStatement: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();
    const statementType = useWatch({ control, name: 'petitionerStatement.statementType' });

    return (
        <div className="space-y-6">
            <FormSection title="Declaración del Peticionario">
                <p className="text-sm text-gray-600 mb-4">Seleccione la opción que aplique a cómo completó este formulario.</p>
                <SelectInput
                    label="Declaración"
                    subtitle="Statement"
                    name="petitionerStatement.statementType"
                    options={[
                        { value: PetitionerStatementType.SELF, label: "Puedo leer y entender inglés..." },
                        { value: PetitionerStatementType.INTERPRETER, label: "Mi intérprete me ha leído todo..." },
                        { value: PetitionerStatementType.PREPARER, label: "A mi petición, el preparador llenó el formulario..." },
                    ]}
                />
                {statementType === PetitionerStatementType.INTERPRETER && (
                    <TextInput
                        label="Idioma en el que el intérprete tradujo"
                        subtitle="Language used by interpreter"
                        name="petitionerStatement.interpreterLanguage"
                    />
                )}
            </FormSection>

            <FormSection title="Información de Contacto del Peticionario">
                <TextInput label="Número de Teléfono" subtitle="Daytime Telephone Number" name="petitionerStatement.contact.phone" type="tel" />
                <TextInput label="Número de Móvil" subtitle="Mobile Telephone Number" name="petitionerStatement.contact.mobile" type="tel" />
                <TextInput label="Correo Electrónico" subtitle="Email Address" name="petitionerStatement.contact.email" type="email" />
            </FormSection>

            <FormSection title="Declaración y Firma">
                <Checkbox
                    label="Certifico, bajo pena de perjurio, que la información que proporcioné es verdadera y correcta."
                    subtitle="I certify, under penalty of perjury, that the information I provided is true and correct."
                    name="petitionerStatement.declaration"
                />
                <TextInput
                    label="Firma del Peticionario (escriba su nombre completo)"
                    subtitle="Petitioner's Signature (type your full name)"
                    name="petitionerStatement.signature"
                />
                <DateInput
                    label="Fecha de la Firma"
                    subtitle="Date of Signature"
                    name="petitionerStatement.signatureDate"
                />
            </FormSection>
        </div>
    );
};

export default Part6PetitionerStatement;
