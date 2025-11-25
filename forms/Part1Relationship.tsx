

import React from 'react';
import { TextInput, SelectInput } from '../components/FormElements';
import { PetitionerStatus } from '../types';

const Part1Relationship: React.FC = () => {
    return (
        <div className="space-y-4">
            <TextInput
                label="Esta petición es para mi:"
                subtitle="This petition is for my:"
                name="relationship.relationshipType"
                defaultValue="Spouse"
                readOnly
                className="bg-slate-100 text-slate-900 font-semibold"
            />
            <SelectInput
                label="Yo soy un(a):"
                subtitle="I am a:"
                name="relationship.petitionerIs"
                options={[
                    { value: PetitionerStatus.LPR, label: 'Residente Permanente Legal' },
                    { value: PetitionerStatus.US_CITIZEN, label: 'Ciudadano Estadounidense' },
                ]}
                defaultValue={PetitionerStatus.LPR}
                className="bg-slate-100 pointer-events-none text-slate-900 font-semibold"
                // FIX: The `readOnly` attribute is not valid for <select> elements. `disabled` should be used instead.
                disabled
            />
        </div>
    );
};

export default Part1Relationship;