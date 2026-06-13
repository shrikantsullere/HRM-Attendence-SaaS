import React, { useState, useEffect } from 'react';
import { Camera, Users, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../utils/axios';
import faceService from '../../services/faceService';
import FaceScanner from '../../components/face/FaceScanner';
import { preloadFaceModels } from '../../hooks/useFaceModels';

const FaceRegistration = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        fetchEmployees();
        preloadFaceModels(); // Start loading AI models in background
    }, []);

    const fetchEmployees = async () => {
        try {
            const res = await api.get('/employees');
            if (Array.isArray(res.data)) {
                setEmployees(res.data);
            } else if (res.data && res.data.data) {
                setEmployees(res.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch employees', error);
        }
    };

    const handleFaceDetected = async (descriptorArray) => {
        setIsScanning(false);
        try {
            const result = await faceService.registerFace(selectedEmployee, descriptorArray);
            setStatus({ type: 'success', message: 'Face registered successfully!' });
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data?.message || 'Failed to register face.' });
        }
    };

    return (
        <div className="p-4 sm:p-6 max-w-4xl mx-auto">
            <div className="mb-6 sm:mb-8 flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-primary/20 text-primary rounded-xl shrink-0">
                    <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white leading-tight">Face Registration</h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Register employee faces for biometric attendance</p>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-700">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Select Employee
                    </label>
                    <div className="relative w-full max-w-full overflow-hidden">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 sm:w-5 sm:h-5 z-10" />
                        <select
                            value={selectedEmployee}
                            onChange={(e) => {
                                setSelectedEmployee(e.target.value);
                                setStatus({ type: '', message: '' });
                                setIsScanning(false);
                            }}
                            className="w-full max-w-full pl-9 sm:pl-10 pr-8 py-2.5 sm:py-3 text-sm sm:text-base bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-slate-800 dark:text-white appearance-none truncate"
                        >
                            <option value="">-- Choose an Employee --</option>
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>
                                    {emp.custom_id} - {emp.name} ({emp.department})
                                </option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6">
                    {selectedEmployee ? (
                        <div className="flex flex-col items-center justify-center">
                            {!isScanning && !status.message ? (
                                <div className="text-center w-full">
                                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-6 rounded-2xl mb-6 sm:mb-8 border border-slate-100 dark:border-slate-700 max-w-sm mx-auto">
                                        <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-white mb-2">Onboarding Instructions</h3>
                                        <ul className="text-xs sm:text-sm text-slate-500 text-left space-y-2">
                                            <li className="flex gap-2"><span>✅</span> Ensure proper lighting</li>
                                            <li className="flex gap-2"><span>✅</span> Look straight at the camera</li>
                                            <li className="flex gap-2"><span>✅</span> Center your face in the circle</li>
                                        </ul>
                                    </div>
                                    <button
                                        onClick={() => setIsScanning(true)}
                                        className="btn-primary py-3 sm:py-4 px-4 sm:px-10 text-sm sm:text-lg rounded-2xl font-bold shadow-xl shadow-primary/30 hover:scale-105 transition-all w-full sm:w-auto whitespace-nowrap"
                                    >
                                        Start Enrollment Scan
                                    </button>
                                </div>
                            ) : isScanning ? (
                                <div className="w-full flex flex-col items-center">
                                    <FaceScanner onFaceDetected={handleFaceDetected} mode="register" />
                                    <button 
                                        onClick={() => setIsScanning(false)} 
                                        className="mt-6 sm:mt-8 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
                                    >
                                        Cancel Scanning
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        <div className="text-center py-10 sm:py-16 px-4">
                            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-slate-200">
                                <Users className="text-slate-300 w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-700">No Employee Selected</h3>
                            <p className="text-xs sm:text-sm text-slate-400 mt-1">Please select an employee from the dropdown above to begin.</p>
                        </div>
                    )}

                    {status.message && !isScanning && (
                        <div className="flex flex-col items-center justify-center py-12 animate-in fade-in zoom-in duration-500">
                            <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-6 border-4 ${
                                status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.3)]' 
                                : 'bg-red-50 border-red-200 text-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]'
                            }`}>
                                {status.type === 'success' ? <CheckCircle size={64} /> : <AlertCircle size={64} />}
                            </div>
                            <h2 className={`text-3xl font-black mb-2 ${status.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>
                                {status.type === 'success' ? 'Enrollment Complete!' : 'Enrollment Failed'}
                            </h2>
                            <p className="text-slate-500 font-medium mb-8 text-lg">{status.message}</p>
                            <button 
                                onClick={() => { setStatus({type:'', message:''}); setIsScanning(true); }}
                                className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                            >
                                Scan Again
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FaceRegistration;
