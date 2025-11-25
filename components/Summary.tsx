import React, { useState, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { I130SpousePetition } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface SummaryProps {
    goToStep: (stepIndex: number) => void;
}

const SummaryField: React.FC<{ label: string; value: any }> = ({ label, value }) => {
    if (value === null || value === undefined || value === '') return null;
    let displayValue = String(value);

    if (typeof value === 'boolean') {
        displayValue = value ? 'Sí' : 'No';
    } else if (Array.isArray(value) && value.length > 0) {
        displayValue = value.join(', ');
    } else if (typeof value === 'object' && value !== null) {
        // Fallback simple para objetos, podría mejorarse
        const entries = Object.entries(value).map(([key, val]) => `${key}: ${val}`).join(', ');
        displayValue = entries || 'N/A';
    }
    
    return (
        <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm leading-6 text-slate-700 sm:col-span-2 sm:mt-0 break-words">{displayValue}</dd>
        </div>
    );
};

const SummarySection: React.FC<{ title: string; onEdit: () => void; children: React.ReactNode }> = ({ title, onEdit, children }) => (
    <div className="my-6 overflow-hidden rounded-lg bg-white shadow border border-slate-200 print-section">
        <div className="px-4 py-3 sm:px-6 bg-slate-50 flex justify-between items-center">
            <h3 className="text-base font-semibold leading-7 text-slate-900">{title}</h3>
            <button onClick={onEdit} className="text-sm font-semibold text-uscis-blue hover:text-uscis-blue-dark print-hidden">Editar</button>
        </div>
        <div className="border-t border-slate-200">
            <dl className="divide-y divide-slate-200">{children}</dl>
        </div>
    </div>
);

const Summary: React.FC<SummaryProps> = ({ goToStep }) => {
    const { getValues } = useFormContext<I130SpousePetition>();
    const data = getValues();
    const [isExportingPdf, setIsExportingPdf] = useState(false);
    const summaryContentRef = useRef<HTMLDivElement>(null);

    const handleExportJson = () => {
        const jsonData = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'resumen-i130.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleExportPdf = async () => {
        if (!summaryContentRef.current) return;

        setIsExportingPdf(true);
        try {
            const canvas = await html2canvas(summaryContentRef.current, {
                scale: 2,
                useCORS: true,
                logging: false,
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: 'a4',
            });
            
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / pdfWidth;
            const imgHeight = canvasHeight / ratio;
            
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdfHeight;

            while (heightLeft > 0) {
                position -= pdfHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;
            }

            pdf.save('resumen-i130.pdf');

        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Hubo un error al generar el PDF.");
        } finally {
            setIsExportingPdf(false);
        }
    };

    return (
        <div>
            <p className="text-slate-600 print-hidden mb-6">Por favor, revise cuidadosamente toda la información ingresada. Puede hacer clic en "Editar" en cualquier sección para volver y hacer cambios.</p>
            
            <div ref={summaryContentRef}>
                 <div className="hidden print-header">
                    <h1 className="text-2xl font-bold text-slate-900">Resumen de Datos - Formulario I-130</h1>
                    <p className="text-slate-600">Este es un resumen no oficial de los datos ingresados.</p>
                </div>
                
                <SummarySection title="Parte 1: Relación" onEdit={() => goToStep(0)}>
                    <SummaryField label="Peticionario es" value={data.relationship.petitionerIs} />
                    <SummaryField label="Relación" value={data.relationship.relationshipType} />
                </SummarySection>

                <SummarySection title="Parte 2: Información del Peticionario" onEdit={() => goToStep(1)}>
                     <SummaryField label="Nombre Completo" value={`${data.petitioner.fullName.firstName} ${data.petitioner.fullName.middleName} ${data.petitioner.fullName.lastName}`} />
                     <SummaryField label="A-Number" value={data.petitioner.aNumber} />
                     <SummaryField label="Fecha de Nacimiento" value={data.petitioner.dob} />
                </SummarySection>

                <SummarySection title="Parte 4: Información del Beneficiario" onEdit={() => goToStep(3)}>
                    <SummaryField label="Nombre Completo" value={`${data.beneficiary.fullName.firstName} ${data.beneficiary.fullName.middleName} ${data.beneficiary.fullName.lastName}`} />
                    <SummaryField label="A-Number" value={data.beneficiary.aNumber} />
                    <SummaryField label="Fecha de Nacimiento" value={data.beneficiary.dob} />
                </SummarySection>
            </div>


            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-4 justify-center print-hidden">
                 <button
                    type="button"
                    onClick={handleExportJson}
                    className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors"
                >
                    Exportar JSON
                </button>
                <button
                    type="button"
                    onClick={handleExportPdf}
                    disabled={isExportingPdf}
                    className="w-full sm:w-auto px-6 py-3 bg-slate-700 text-white font-semibold rounded-md hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-wait"
                >
                    {isExportingPdf ? 'Generando PDF...' : 'Descargar PDF'}
                </button>
            </div>
        </div>
    );
};

export default Summary;