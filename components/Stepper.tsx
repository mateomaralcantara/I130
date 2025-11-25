import React from 'react';

interface StepperProps {
    steps: string[];
    currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
    return (
        <nav aria-label="Progress">
            <ol role="list" className="flex items-center">
                {steps.map((step, stepIdx) => (
                    <li key={step} className={`relative ${stepIdx !== steps.length - 1 ? 'flex-1' : ''}`}>
                        {stepIdx <= currentStep ? (
                            // Completed or Current Step
                            <div className="flex items-center text-sm font-semibold">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-uscis-blue text-white">
                                    {stepIdx < currentStep ? (
                                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <span>{stepIdx + 1}</span>
                                    )}
                                </span>
                                <span className={`ml-3 hidden md:inline-block ${stepIdx === currentStep ? 'text-uscis-blue' : 'text-slate-700'}`}>{step}</span>
                            </div>
                        ) : (
                            // Upcoming Step
                             <div className="flex items-center text-sm font-semibold">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 bg-white text-slate-500">
                                    <span>{stepIdx + 1}</span>
                                </span>
                                <span className="ml-3 hidden text-slate-500 md:inline-block">{step}</span>
                            </div>
                        )}

                        {/* Connector */}
                        {stepIdx !== steps.length - 1 ? (
                            <div className="absolute inset-0 top-4 left-4 -z-10 h-0.5 w-full bg-slate-200" aria-hidden="true">
                                <div className={`h-0.5 bg-uscis-blue transition-all duration-500 ${stepIdx < currentStep ? 'w-full' : 'w-0'}`} />
                            </div>
                        ) : null}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Stepper;