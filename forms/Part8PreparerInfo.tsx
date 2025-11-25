
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { TextInput, DateInput, Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition } from '../types';

const Part8PreparerInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();
    const isPreparerUsed = useWatch({ control, name: 'preparer.isPreparerUsed' });

    return (
        <div className="space-y-6">
            <Checkbox
                label="Una persona que no es el peticionario preparó esta petición."
                subtitle="A person other than the petitioner prepared this petition."
                name="preparer.isPreparerUsed"
            />
            {isPreparerUsed && (
                 <div className="space-y-6">
                    <FormSection title="Nombre Completo del Preparador">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <TextInput label="Apellido" subtitle="Last Name" name="preparer.fullName.lastName" />
                            <TextInput label="Nombre" subtitle="First Name" name="preparer.fullName.firstName" />
                            <TextInput label="Segundo Nombre" subtitle="Middle Name" name="preparer.fullName.middleName" />
                        </div>
                    </FormSection>

                    <FormSection title="Información de Contacto del Preparador">
                        <TextInput label="Nombre de la Organización (si aplica)" subtitle="Organization Name (if any)" name="preparer.organizationName" />
                        <TextInput label="Teléfono" subtitle="Telephone Number" name="preparer.contact.phone" />
                        <TextInput label="Correo Electrónico" subtitle="Email Address" name="preparer.contact.email" />
                    </FormSection>
                    
                     <FormSection title="Declaración y Firma del Preparador">
                        <Checkbox label="No soy un abogado ni un representante acreditado, pero he preparado esta petición en nombre del peticionario." subtitle="I am not an attorney or accredited representative, but have prepared this petition on behalf of the petitioner." name="preparer.declaration" />
                        <TextInput label="Firma del Preparador" subtitle="Preparer's Signature" name="preparer.signature" />
                        <DateInput label="Fecha de la Firma" subtitle="Date of Signature" name="preparer.signatureDate" />
                    </FormSection>
                </div>
            )}
        </div>
    );
};

export default Part8PreparerInfo;
