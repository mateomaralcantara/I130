
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { TextInput, DateInput, Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition } from '../types';

const Part7InterpreterInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();
    const isInterpreterUsed = useWatch({ control, name: 'interpreter.isInterpreterUsed' });

    return (
        <div className="space-y-6">
            <Checkbox
                label="Un intérprete completó esta sección."
                subtitle="An interpreter completed this section."
                name="interpreter.isInterpreterUsed"
            />
            {isInterpreterUsed && (
                <div className="space-y-6">
                    <FormSection title="Nombre Completo del Intérprete">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <TextInput label="Apellido" subtitle="Last Name" name="interpreter.fullName.lastName" />
                            <TextInput label="Nombre" subtitle="First Name" name="interpreter.fullName.firstName" />
                            <TextInput label="Segundo Nombre" subtitle="Middle Name" name="interpreter.fullName.middleName" />
                        </div>
                    </FormSection>

                    <FormSection title="Información de Contacto del Intérprete">
                        <TextInput label="Nombre de la Organización (si aplica)" subtitle="Organization Name (if any)" name="interpreter.organizationName" />
                        <TextInput label="Teléfono" subtitle="Telephone Number" name="interpreter.contact.phone" />
                        <TextInput label="Correo Electrónico" subtitle="Email Address" name="interpreter.contact.email" />
                    </FormSection>
                    
                     <FormSection title="Certificación y Firma del Intérprete">
                        <TextInput label="Idioma en el que tradujo" subtitle="Language of Interpretation" name="interpreter.language" />
                        <Checkbox label="Certifico que soy fluido en inglés y en el idioma de arriba..." subtitle="I certify that I am fluent in English and the language above..." name="interpreter.certification" />
                        <TextInput label="Firma del Intérprete" subtitle="Interpreter's Signature" name="interpreter.signature" />
                        <DateInput label="Fecha de la Firma" subtitle="Date of Signature" name="interpreter.signatureDate" />
                    </FormSection>
                </div>
            )}
        </div>
    );
};

export default Part7InterpreterInfo;
