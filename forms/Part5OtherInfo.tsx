
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { Checkbox } from '../components/FormElements';
import FormSection from '../components/FormSection';
import { I130SpousePetition } from '../types';

const Part5OtherInfo: React.FC = () => {
    const { control } = useFormContext<I130SpousePetition>();

    // This section is simplified. In a real scenario, it would use useFieldArray for previous petitions.
    // For this example, a simple checkbox will suffice to illustrate the structure.
    const hasFiledPreviousPetitions = useWatch({ control, name: 'otherInfo.hasFiledPreviousPetitions' });

    return (
        <div className="space-y-6">
            <FormSection title="Peticiones Previas">
                <Checkbox
                    label="He presentado anteriormente una petición para este beneficiario o cualquier otro extranjero"
                    subtitle="I have previously filed a petition for this beneficiary or any other alien"
                    name="otherInfo.hasFiledPreviousPetitions"
                />
                {hasFiledPreviousPetitions && (
                    <div className="mt-4 p-4 border-l-4 border-blue-200 bg-blue-50">
                        <p className="text-sm text-gray-700">
                            Si marcó "Sí", deberá proporcionar detalles sobre cada petición previa en la sección de Información Adicional (Parte 9).
                            <br/>
                            <span className="text-xs text-gray-500">If you selected "Yes," you must provide details about each prior petition in the Additional Information section (Part 9).</span>
                        </p>
                    </div>
                )}
            </FormSection>

            <FormSection title="Otras Peticiones Simultáneas">
                 <Checkbox
                    label="Estoy presentando peticiones separadas para otros familiares al mismo tiempo"
                    subtitle="I am filing separate petitions for other relatives at the same time"
                    name="otherInfo.isFilingOtherPetitions"
                />
            </FormSection>
        </div>
    );
};

export default Part5OtherInfo;
