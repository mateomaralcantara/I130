import React from 'react';

const Disclaimer: React.FC = () => {
    return (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 mb-6 rounded-md shadow-sm" role="alert">
            <p className="font-bold">Aviso Importante / Important Notice</p>
            <p className="text-sm">
                Esta herramienta es solo para recopilar datos. No es un formulario oficial de USCIS ni asesoría legal. 
                Verifica siempre la versión vigente del formulario en <a href="https://www.uscis.gov/i-130" target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:text-yellow-900">uscis.gov</a>.
            </p>
        </div>
    );
};

export default Disclaimer;