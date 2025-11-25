import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { I130SpousePetition, initialData } from './types';
import { supabase } from './supabaseClient';

import Stepper from './components/Stepper';
import Disclaimer from './components/Disclaimer';
import Summary from './components/Summary';

// Import form step components
import Part1Relationship from './forms/Part1Relationship';
import Part2PetitionerInfo from './forms/Part2PetitionerInfo';
import Part3PetitionerBiographic from './forms/Part3PetitionerBiographic';
import Part4BeneficiaryInfo from './forms/Part4BeneficiaryInfo';
import Part5OtherInfo from './forms/Part5OtherInfo';
import Part6PetitionerStatement from './forms/Part6PetitionerStatement';
import Part7InterpreterInfo from './forms/Part7InterpreterInfo';
import Part8PreparerInfo from './forms/Part8PreparerInfo';
import Part9AdditionalInfo from './forms/Part9AdditionalInfo';
import Part10SpouseSupplemental from './forms/Part10SpouseSupplemental';

// Helper to transform Supabase flat data into nested form state
const transformSupabaseToForm = (dbData: any): I130SpousePetition => {
    const petition = dbData.petitions[0] || {};
    const petitioner = dbData.petitioners[0] || {};
    const biographics = dbData.petitioner_biographics[0] || {};
    const beneficiary = dbData.beneficiaries[0] || {};

    return {
        relationship: {
            relationshipType: "Spouse",
            petitionerIs: petition.petitioner_status || initialData.relationship.petitionerIs,
        },
        petitioner: {
            aNumber: petitioner.a_number || '',
            uscisOnlineAccountNumber: petitioner.uscis_online_account_number || '',
            ssn: petitioner.ssn || '',
            fullName: {
                lastName: petitioner.last_name || '',
                firstName: petitioner.first_name || '',
                middleName: petitioner.middle_name || '',
            },
            otherNames: dbData.other_names?.filter((n:any) => n.petitioner_id === petitioner.id).map((n: any) => ({
                type: n.name_type,
                fullName: { lastName: n.last_name, firstName: n.first_name, middleName: n.middle_name },
            })) || [],
            hasOtherNames: petitioner.has_other_names || false,
            dob: petitioner.dob || '',
            cityOfBirth: petitioner.city_of_birth || '',
            stateOfBirth: petitioner.state_of_birth || '',
            countryOfBirth: petitioner.country_of_birth || '',
            countryOfCitizenship: petitioner.country_of_citizenship || '',
            physicalAddress: {
                street: petitioner.physical_street || '',
                aptType: petitioner.physical_apt_type || '',
                aptNumber: petitioner.physical_apt_number || '',
                city: petitioner.physical_city || '',
                state: petitioner.physical_state || '',
                zipCode: petitioner.physical_zip_code || '',
                country: petitioner.physical_country || '',
            },
            isMailingAddressSame: petitioner.is_mailing_address_same ?? true,
            mailingAddress: {
                street: petitioner.mailing_street || '',
                aptType: petitioner.mailing_apt_type || '',
                aptNumber: petitioner.mailing_apt_number || '',
                city: petitioner.mailing_city || '',
                state: petitioner.mailing_state || '',
                zipCode: petitioner.mailing_zip_code || '',
                country: petitioner.mailing_country || '',
            },
            maritalStatus: petitioner.marital_status || '',
            currentMarriageDate: petitioner.current_marriage_date || '',
            placeOfCurrentMarriage: {
                city: petitioner.place_of_marriage_city || '',
                state: petitioner.place_of_marriage_state || '',
                country: petitioner.place_of_marriage_country || '',
            },
            hasPreviousMarriages: petitioner.has_previous_marriages || false,
            previousMarriages: dbData.previous_marriages?.filter((m:any) => m.petitioner_id === petitioner.id).map((m: any) => ({
                 spouseFullName: { lastName: m.spouse_last_name, firstName: m.spouse_first_name, middleName: m.spouse_middle_name },
                 marriageStartDate: m.start_date,
                 marriageEndDate: m.end_date,
                 marriageEndReason: m.end_reason,
            })) || [],
            isLPR: true,
            classOfAdmission: petitioner.class_of_admission || '',
            dateBecameLPR: petitioner.date_became_lpr || '',
            howGotLPR: petitioner.how_got_lpr || '',
            // These are not yet in the DB schema but need to be here
            addressHistory: [],
            employmentHistory: [],
            parent1: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "" },
            parent2: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "" },
        },
        petitionerBiographic: {
            ethnicity: biographics.ethnicity || '',
            race: biographics.race || [],
            height: { feet: biographics.height_feet || '', inches: biographics.height_inches || '' },
            weight: biographics.weight || '',
            eyeColor: biographics.eye_color || '',
            hairColor: biographics.hair_color || '',
        },
        beneficiary: {
            aNumber: beneficiary.a_number || '',
            uscisOnlineAccountNumber: beneficiary.uscis_online_account_number || '',
            ssn: beneficiary.ssn || '',
            fullName: {
                lastName: beneficiary.last_name || '',
                firstName: beneficiary.first_name || '',
                middleName: beneficiary.middle_name || '',
            },
            hasOtherNames: beneficiary.has_other_names || false,
            otherNames: dbData.other_names?.filter((n:any) => n.beneficiary_id === beneficiary.id).map((n: any) => ({
                type: n.name_type,
                fullName: { lastName: n.last_name, firstName: n.first_name, middleName: n.middle_name },
            })) || [],
            dob: beneficiary.dob || '',
            gender: beneficiary.gender || '',
            cityOfBirth: beneficiary.city_of_birth || '',
            stateOfBirth: beneficiary.state_of_birth || '',
            countryOfBirth: beneficiary.country_of_birth || '',
            countryOfCitizenship: beneficiary.country_of_citizenship || '',
            physicalAddress: {
                street: beneficiary.physical_street || '',
                aptType: beneficiary.physical_apt_type || '',
                aptNumber: beneficiary.physical_apt_number || '',
                city: beneficiary.physical_city || '',
                state: beneficiary.physical_state || '',
                zipCode: beneficiary.physical_zip_code || '',
                country: beneficiary.physical_country || '',
            },
            hasLivedTogether: beneficiary.has_lived_together || false,
            isCurrentlyInUS: beneficiary.is_currently_in_us || false,
            i94Number: beneficiary.i94_number || '',
            lastEntryDate: beneficiary.last_entry_date || '',
            lastEntryPlace: beneficiary.last_entry_place || '',
            classOfAdmission: beneficiary.class_of_admission || '',
            authorizedStayExpires: beneficiary.authorized_stay_expires || '',
            wasInImmigrationProceedings: beneficiary.was_in_immigration_proceedings || false,
            proceedingsDetails: {
                type: beneficiary.proceedings_type || '',
                place: beneficiary.proceedings_place || '',
                date: beneficiary.proceedings_date || '',
            },
            willAdjustStatus: beneficiary.will_adjust_status || false,
            uscisOffice: beneficiary.uscis_office || '',
            consulateCity: beneficiary.consulate_city || '',
            consulateCountry: beneficiary.consulate_country || '',
             // Not yet in schema
            isMailingAddressSame: true,
            mailingAddress: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
            lastAddressTogether: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
            hasPreviousMarriages: false,
            previousMarriages: [],
            children: [],
            hasChildren: false,
            passportNumber: "",
            travelDocumentNumber: "",
            countryOfPassportIssuance: "",
            passportExpirationDate: "",
            beneficiaryNativeWrittenName: "",
        },
        otherInfo: {
            hasFiledPreviousPetitions: petition.has_filed_previous_petitions || false,
            isFilingOtherPetitions: petition.is_filing_other_petitions || false,
            previousPetitions: [],
        },
        petitionerStatement: {
            statementType: petition.statement_type || '',
            interpreterLanguage: petition.interpreter_language || '',
            contact: {
                phone: petition.petitioner_phone || '',
                mobile: petition.petitioner_mobile || '',
                email: petition.petitioner_email || '',
            },
            declaration: petition.petitioner_declaration || false,
            signature: petition.petitioner_signature || '',
            signatureDate: petition.petitioner_signature_date || '',
        },
        additionalInfo: {
            entries: dbData.additional_info_entries?.map((e: any) => ({
                page: e.page,
                part: e.part,
                item: e.item,
                text: e.text_content,
            })) || [],
        },
        // Parts not yet fully modeled in DB
        interpreter: initialData.interpreter,
        preparer: initialData.preparer,
        spouseSupplemental: initialData.spouseSupplemental,
    };
};

const App: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [lastSaveTime, setLastSaveTime] = useState<string | null>(null);

    const steps = useMemo(() => [
        { title: 'Relación', subtitle: 'Part 1. Relationship', component: Part1Relationship },
        { title: 'Info. del Peticionario', subtitle: 'Part 2. Petitioner Information', component: Part2PetitionerInfo },
        { title: 'Datos Biográficos Peticionario', subtitle: 'Part 3. Petitioner Biographic Info', component: Part3PetitionerBiographic },
        { title: 'Info. del Beneficiario', subtitle: 'Part 4. Beneficiary Information', component: Part4BeneficiaryInfo },
        { title: 'Otra Información', subtitle: 'Part 5. Other Information', component: Part5OtherInfo },
        { title: 'Declaración Peticionario', subtitle: 'Part 6. Petitioner\'s Statement', component: Part6PetitionerStatement },
        { title: 'Info. del Intérprete', subtitle: 'Part 7. Interpreter Information', component: Part7InterpreterInfo },
        { title: 'Info. del Preparador', subtitle: 'Part 8. Preparer Information', component: Part8PreparerInfo },
        { title: 'Info. Adicional', subtitle: 'Part 9. Additional Information', component: Part9AdditionalInfo },
        { title: 'Info. Suplementaria Cónyuge', subtitle: 'Spouse Supplemental Information', component: Part10SpouseSupplemental },
        { title: 'Resumen y Revisión', subtitle: 'Summary and Review' },
    ], []);

    const methods = useForm<I130SpousePetition>({
        defaultValues: initialData,
    });

    const { reset, trigger, getValues } = methods;

    // Load data from Supabase on initial render
    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                // Fetch all related data in one go
                const { data, error } = await supabase.from('petitions').select(`
                    *,
                    petitioners(*, petitioner_biographics(*)),
                    beneficiaries(*),
                    other_names(*),
                    previous_marriages(*),
                    additional_info_entries(*)
                `).eq('id', 1);

                if (error) throw error;
                
                if (data && data.length > 0) {
                    // We need to structure the data correctly for the form
                    const flatData = {
                        petitions: data.map(p => ({ ...p, petitioners: undefined, beneficiaries: undefined, other_names: undefined, previous_marriages: undefined, additional_info_entries: undefined })),
                        petitioners: data.flatMap(p => p.petitioners ? [p.petitioners] : []),
                        petitioner_biographics: data.flatMap(p => p.petitioners?.petitioner_biographics ? [p.petitioners.petitioner_biographics] : []),
                        beneficiaries: data.flatMap(p => p.beneficiaries ? [p.beneficiaries] : []),
                        other_names: data.flatMap(p => p.other_names || []),
                        previous_marriages: data.flatMap(p => p.previous_marriages || []),
                        additional_info_entries: data.flatMap(p => p.additional_info_entries || []),
                    };
                    const formData = transformSupabaseToForm(flatData);
                    reset(formData);
                }
            } catch (error) {
                console.error("Error loading data from Supabase:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [reset]);

    const handleSave = useCallback(async () => {
        setIsSaving(true);
        const formData = getValues();
        const petitionId = 1;
        const petitionerId = 1;
        const beneficiaryId = 1;

        try {
            // 1. Save to `petitions` table
            await supabase.from('petitions').upsert({
                id: petitionId,
                petitioner_status: formData.relationship.petitionerIs,
                has_filed_previous_petitions: formData.otherInfo.hasFiledPreviousPetitions,
                is_filing_other_petitions: formData.otherInfo.isFilingOtherPetitions,
                statement_type: formData.petitionerStatement.statementType,
                interpreter_language: formData.petitionerStatement.interpreterLanguage,
                petitioner_phone: formData.petitionerStatement.contact.phone,
                petitioner_mobile: formData.petitionerStatement.contact.mobile,
                petitioner_email: formData.petitionerStatement.contact.email,
                petitioner_declaration: formData.petitionerStatement.declaration,
                petitioner_signature: formData.petitionerStatement.signature,
                petitioner_signature_date: formData.petitionerStatement.signatureDate || null,
                is_interpreter_used: formData.interpreter.isInterpreterUsed,
                is_preparer_used: formData.preparer.isPreparerUsed,
                updated_at: new Date().toISOString(),
            });

            // 2. Save to `petitioners` table
            const { petitioner } = formData;
            await supabase.from('petitioners').upsert({
                id: petitionerId,
                petition_id: petitionId,
                a_number: petitioner.aNumber,
                uscis_online_account_number: petitioner.uscisOnlineAccountNumber,
                ssn: petitioner.ssn,
                last_name: petitioner.fullName.lastName,
                first_name: petitioner.fullName.firstName,
                middle_name: petitioner.fullName.middleName,
                has_other_names: petitioner.hasOtherNames,
                dob: petitioner.dob || null,
                city_of_birth: petitioner.cityOfBirth,
                state_of_birth: petitioner.stateOfBirth,
                country_of_birth: petitioner.countryOfBirth,
                country_of_citizenship: petitioner.countryOfCitizenship,
                physical_street: petitioner.physicalAddress.street,
                physical_apt_type: petitioner.physicalAddress.aptType,
                physical_apt_number: petitioner.physicalAddress.aptNumber,
                physical_city: petitioner.physicalAddress.city,
                physical_state: petitioner.physicalAddress.state,
                physical_zip_code: petitioner.physicalAddress.zipCode,
                physical_country: petitioner.physicalAddress.country,
                is_mailing_address_same: petitioner.isMailingAddressSame,
                marital_status: petitioner.maritalStatus,
                current_marriage_date: petitioner.currentMarriageDate || null,
                place_of_marriage_city: petitioner.placeOfCurrentMarriage.city,
                place_of_marriage_state: petitioner.placeOfCurrentMarriage.state,
                place_of_marriage_country: petitioner.placeOfCurrentMarriage.country,
                has_previous_marriages: petitioner.hasPreviousMarriages,
                class_of_admission: petitioner.classOfAdmission,
                date_became_lpr: petitioner.dateBecameLPR || null,
                how_got_lpr: petitioner.howGotLPR,
            });
            
             // 2a. Save Petitioner Biographics
            const { petitionerBiographic } = formData;
            await supabase.from('petitioner_biographics').upsert({
                id: petitionerId,
                petitioner_id: petitionerId,
                ethnicity: petitionerBiographic.ethnicity,
                race: petitionerBiographic.race,
                height_feet: petitionerBiographic.height.feet,
                height_inches: petitionerBiographic.height.inches,
                weight: petitionerBiographic.weight,
                eye_color: petitionerBiographic.eyeColor,
                hair_color: petitionerBiographic.hairColor,
            });

            // 3. Save to `beneficiaries` table
            const { beneficiary } = formData;
            await supabase.from('beneficiaries').upsert({
                id: beneficiaryId,
                petition_id: petitionId,
                a_number: beneficiary.aNumber,
                uscis_online_account_number: beneficiary.uscisOnlineAccountNumber,
                ssn: beneficiary.ssn,
                last_name: beneficiary.fullName.lastName,
                first_name: beneficiary.fullName.firstName,
                middle_name: beneficiary.fullName.middleName,
                has_other_names: beneficiary.hasOtherNames,
                dob: beneficiary.dob || null,
                gender: beneficiary.gender,
                city_of_birth: beneficiary.cityOfBirth,
                state_of_birth: beneficiary.stateOfBirth,
                country_of_birth: beneficiary.countryOfBirth,
                country_of_citizenship: beneficiary.countryOfCitizenship,
                physical_street: beneficiary.physicalAddress.street,
                physical_apt_type: beneficiary.physicalAddress.aptType,
                physical_apt_number: beneficiary.physicalAddress.aptNumber,
                physical_city: beneficiary.physicalAddress.city,
                physical_state: beneficiary.physicalAddress.state,
                physical_zip_code: beneficiary.physicalAddress.zipCode,
                physical_country: beneficiary.physicalAddress.country,
                has_lived_together: beneficiary.hasLivedTogether,
                is_currently_in_us: beneficiary.isCurrentlyInUS,
                i94_number: beneficiary.i94Number,
                last_entry_date: beneficiary.lastEntryDate || null,
                last_entry_place: beneficiary.lastEntryPlace,
                class_of_admission: beneficiary.classOfAdmission,
                authorized_stay_expires: beneficiary.authorizedStayExpires || null,
                was_in_immigration_proceedings: beneficiary.wasInImmigrationProceedings,
                proceedings_type: beneficiary.proceedingsDetails.type,
                proceedings_place: beneficiary.proceedingsDetails.place,
                proceedings_date: beneficiary.proceedingsDetails.date || null,
                will_adjust_status: beneficiary.willAdjustStatus,
                uscis_office: beneficiary.uscisOffice,
                consulate_city: beneficiary.consulateCity,
                consulate_country: beneficiary.consulateCountry,
            });
            
            // 4. Handle one-to-many relationships (Delete all then insert new)
            // Petitioner's Previous Marriages
            await supabase.from('previous_marriages').delete().eq('petitioner_id', petitionerId);
            if (petitioner.hasPreviousMarriages && petitioner.previousMarriages.length > 0) {
                const marriagesToInsert = petitioner.previousMarriages.map(m => ({
                    petitioner_id: petitionerId,
                    spouse_last_name: m.spouseFullName.lastName,
                    spouse_first_name: m.spouseFullName.firstName,
                    spouse_middle_name: m.spouseFullName.middleName,
                    start_date: m.marriageStartDate || null,
                    end_date: m.marriageEndDate || null,
                    end_reason: m.marriageEndReason,
                }));
                await supabase.from('previous_marriages').insert(marriagesToInsert);
            }

            // Additional Info
            await supabase.from('additional_info_entries').delete().eq('petition_id', petitionId);
            if(formData.additionalInfo.entries.length > 0) {
                const entriesToInsert = formData.additionalInfo.entries.map(e => ({
                    petition_id: petitionId,
                    page: e.page,
                    part: e.part,
                    item: e.item,
                    text_content: e.text,
                }));
                await supabase.from('additional_info_entries').insert(entriesToInsert);
            }

            setLastSaveTime(new Date().toLocaleTimeString());

        } catch (error) {
            console.error("Error saving data to Supabase:", error);
            alert("Hubo un error al guardar los datos.");
        } finally {
            setIsSaving(false);
        }
    }, [getValues]);

    const nextStep = async () => {
        const isValid = await trigger();
        if (isValid && currentStep < steps.length - 1) {
            await handleSave();
            setCurrentStep(currentStep + 1);
            window.scrollTo(0, 0);
        }
    };

    const prevStep = async () => {
        if (currentStep > 0) {
            await handleSave();
            setCurrentStep(currentStep - 1);
            window.scrollTo(0, 0);
        }
    };
    
    const goToStep = (stepIndex: number) => {
        if (stepIndex >= 0 && stepIndex < steps.length) {
            setCurrentStep(stepIndex);
        }
    };

    const CurrentStepComponent = steps[currentStep]?.component;

    if (isLoading) {
        return <div className="flex justify-center items-center min-h-screen">Cargando datos...</div>;
    }

    return (
        <FormProvider {...methods}>
            <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8 text-slate-900">
                <div className="max-w-4xl mx-auto print-container">
                    <header className="text-center mb-6 print-hidden">
                        <h1 className="text-3xl font-bold text-uscis-blue">Asistente de Formulario I-130</h1>
                        <p className="text-slate-600">Petición de Cónyuge por Residente Permanente</p>
                    </header>
                    
                    <div className="print-hidden">
                        <Disclaimer />
                    </div>

                    <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8">
                        <div className="print-hidden">
                            <Stepper steps={steps.map(s => s.title)} currentStep={currentStep} />
                        </div>
                        
                        <div className="mt-8">
                           <div className="text-center md:text-left">
                                <h2 className="text-2xl font-semibold text-slate-800">{steps[currentStep].title}</h2>
                                <p className="text-sm text-slate-500 mb-6">{steps[currentStep].subtitle}</p>
                           </div>
                            
                            <form onSubmit={e => e.preventDefault()}>
                                {CurrentStepComponent ? <CurrentStepComponent /> : <Summary goToStep={goToStep} />}
                            </form>
                        </div>
                        
                         <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center print-hidden">
                            <button
                                type="button"
                                onClick={prevStep}
                                disabled={currentStep === 0 || isSaving}
                                className="w-full sm:w-auto mb-2 sm:mb-0 px-6 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
                            >
                                Anterior
                            </button>

                            <div className="text-center">
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="px-4 py-2 text-sm bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors disabled:bg-green-400"
                                >
                                    {isSaving ? 'Guardando...' : 'Guardar Borrador'}
                                </button>
                                {lastSaveTime && <p className="text-xs text-slate-500 mt-1">Guardado a las {lastSaveTime}</p>}
                            </div>

                            {currentStep < steps.length - 1 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    disabled={isSaving}
                                    className="w-full sm:w-auto mt-2 sm:mt-0 px-6 py-2 bg-uscis-blue text-white font-semibold rounded-md hover:bg-uscis-blue-dark transition-colors disabled:opacity-50"
                                >
                                    Siguiente
                                </button>
                            ) : <div className="w-full sm:w-auto"></div>}
                        </div>
                    </div>
                </div>
            </div>
        </FormProvider>
    );
};

export default App;