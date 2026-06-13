import React, { useState, useEffect } from 'react';
import { Camera, CheckCircle, AlertCircle, Fingerprint, LogOut, Clock, CalendarCheck } from 'lucide-react';
import faceService from '../../services/faceService';
import FaceScanner from '../../components/face/FaceScanner';
import { preloadFaceModels } from '../../hooks/useFaceModels';

const FaceAttendance = () => {
    const [attendanceState, setAttendanceState] = useState('loading'); // loading, not_checked_in, checked_in, checked_out
    const [isScanning, setIsScanning] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [scanMode, setScanMode] = useState('check-in'); // check-in or check-out
    const [status, setStatus] = useState({ type: '', message: '' });
    const [timeInfo, setTimeInfo] = useState(null);

    // Fetch initial status on mount
    const fetchStatus = async () => {
        try {
            const data = await faceService.getTodayStatus();
            setAttendanceState(data.status);
            
            if (data.status === 'not_checked_in') {
                // Auto-start camera for check-in!
                setScanMode('check-in');
                setIsScanning(true);
            } else if (data.status === 'checked_in') {
                setTimeInfo(data.in_time);
            } else if (data.status === 'checked_out') {
                setTimeInfo(data.out_time);
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to fetch attendance status.' });
            setAttendanceState('error');
        }
    };

    useEffect(() => {
        fetchStatus();
        preloadFaceModels(); // Preload instantly in background
    }, []);

    const handleFaceDetected = async (descriptorArray, livenessData) => {
        setIsScanning(false);
        setIsVerifying(true);
        setStatus({ type: 'info', message: 'Verifying Identity... Please wait.' });
        
        try {
            let result;
            if (scanMode === 'check-in') {
                result = await faceService.checkIn(descriptorArray, livenessData);
            } else {
                result = await faceService.checkOut(descriptorArray, livenessData);
            }

            if (result.success) {
                setStatus({ type: 'success', message: result.message });
                setTimeout(() => {
                    setStatus({ type: '', message: '' });
                    fetchStatus();
                    setIsVerifying(false);
                }, 2000);
            } else {
                setStatus({ type: 'error', message: result.message });
                setIsVerifying(false);
            }
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data?.message || 'Face recognition failed.' });
            setIsVerifying(false);
        }
    };

    const handleManualCheckOutStart = () => {
        setStatus({ type: '', message: '' });
        setScanMode('check-out');
        setIsScanning(true);
    };

    const handleRetry = () => {
        setStatus({ type: '', message: '' });
        setIsScanning(true);
    };

    if (attendanceState === 'loading') {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-4xl mx-auto min-h-[80vh] flex flex-col items-center justify-center">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-4">
                    <Fingerprint size={40} />
                </div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Smart Attendance</h1>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    Verify your identity instantly. Just look at the camera.
                </p>
            </div>

            <div className="w-full bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-700 p-8 sm:p-12 overflow-hidden relative">
                
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-indigo-500 to-purple-500"></div>
                
                {/* Dashboard / Status Display (when not scanning and no immediate result message) */}
                {!isScanning && !status.message && (
                    <div className="flex flex-col items-center justify-center py-4">
                        
                        {attendanceState === 'checked_in' && (
                            <div className="text-center">
                                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Clock size={48} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Attendance Marked Successfully ✅</h2>
                                <p className="text-slate-500 dark:text-slate-400 mb-8">
                                    You checked in today at {new Date(timeInfo).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}. Welcome Back!
                                </p>
                                
                                <button
                                    onClick={handleManualCheckOutStart}
                                    className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-rose-500 rounded-2xl hover:shadow-[0_0_40px_rgba(244,63,94,0.4)] hover:-translate-y-1 overflow-hidden"
                                >
                                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                                    <LogOut className="mr-3" size={24} />
                                    <span>Scan to Check-Out</span>
                                </button>
                            </div>
                        )}

                        {attendanceState === 'checked_out' && (
                            <div className="text-center">
                                <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CalendarCheck size={48} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Check-Out Completed Successfully ✅</h2>
                                <p className="text-slate-500 dark:text-slate-400 mb-8">
                                    You checked out today at {new Date(timeInfo).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}. Have a Great Day!
                                </p>
                            </div>
                        )}
                        
                        {attendanceState === 'not_checked_in' && (
                            <button
                                onClick={() => setIsScanning(true)}
                                className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-primary rounded-2xl focus:outline-none hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:-translate-y-1 overflow-hidden"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                                <Camera className="mr-3" size={28} />
                                <span className="text-xl">Start Check-In Scan</span>
                            </button>
                        )}
                    </div>
                )}

                {/* Scanner View */}
                {isScanning && (
                    <div className="w-full flex flex-col items-center py-4 animate-in fade-in duration-500">
                        <div className="mb-6 text-center">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white uppercase tracking-widest">
                                {scanMode === 'check-in' ? 'Check-In Scan' : 'Check-Out Scan'}
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">Center your face to auto-capture.</p>
                        </div>
                        <FaceScanner onFaceDetected={handleFaceDetected} mode="attendance" />
                        
                        {/* Only show cancel if they manually initiated check-out or re-initiated check-in */}
                        <button 
                            onClick={() => {
                                setIsScanning(false);
                                if (attendanceState === 'not_checked_in') {
                                    // If they cancel check-in, just stay on the screen so they can click start again
                                }
                            }}
                            className="mt-8 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
                        >
                            Cancel Verification
                        </button>
                    </div>
                )}

                {/* Result Message View */}
                {status.message && !isScanning && (
                    <div className="flex flex-col items-center justify-center py-8 animate-in fade-in zoom-in duration-500">
                        <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-6 border-4 ${
                            status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.3)]' :
                            status.type === 'error' ? 'bg-red-50 border-red-200 text-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]' :
                            'bg-blue-50 border-blue-200 text-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)]'
                        }`}>
                            {status.type === 'success' ? <CheckCircle size={64} /> : 
                             status.type === 'error' ? <AlertCircle size={64} /> : 
                             <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>}
                        </div>
                        <h2 className={`text-3xl font-black mb-3 ${
                            status.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 
                            status.type === 'error' ? 'text-red-600 dark:text-red-400' :
                            'text-blue-600 dark:text-blue-400'
                        }`}>
                            {status.type === 'success' ? 'Success!' : 
                             status.type === 'error' ? 'Scan Failed' : 
                             'Verifying...'}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 text-center mb-10 text-lg font-medium">{status.message}</p>
                        
                        {status.type === 'error' && (
                            <button
                                onClick={handleRetry}
                                className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                            >
                                Try Again
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FaceAttendance;
