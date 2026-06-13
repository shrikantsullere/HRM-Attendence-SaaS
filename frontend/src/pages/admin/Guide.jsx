import React from 'react';
import { BookOpen, Users, CalendarCheck, ShieldCheck, Wallet, Settings, Activity } from 'lucide-react';

const Guide = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
          <BookOpen className="text-primary" size={32} />
          Project Guide & How to Use
        </h1>
        <p className="text-slate-500 mt-2 text-sm max-w-3xl leading-relaxed">
          Welcome to the Kiaan HRM Pro documentation. Here you will find step-by-step instructions on how to set up your company, manage employees, and process payroll using the platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Settings className="text-primary" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">1. Initial Setup & Settings</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> Go to the <strong>Settings</strong> tab.</p>
            <p><strong>Step 2:</strong> Update your company profile, logo, and basic information.</p>
            <p><strong>Step 3:</strong> Configure working shifts (e.g., Morning Shift, Night Shift) and define their start and end times.</p>
            <p><strong>Step 4:</strong> Set up any geolocation rules or allowed IP addresses for attendance if required.</p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <Users className="text-indigo-600" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">2. Adding Employees</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> Navigate to the <strong>Employees</strong> menu.</p>
            <p><strong>Step 2:</strong> Click on "Add Employee". Fill in their personal details, assign a department, and set their base salary.</p>
            <p><strong>Step 3:</strong> Provide them with their unique <strong>User ID</strong> and <strong>Password</strong> to login to the Employee Portal.</p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <ShieldCheck className="text-emerald-600" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">3. Face Registration (Biometrics)</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> Ask the employee to log in to their portal, OR go to the <strong>Face Register</strong> tab as an Admin.</p>
            <p><strong>Step 2:</strong> Select the employee and start the camera scan.</p>
            <p><strong>Step 3:</strong> The AI model will capture and encode their facial structure securely.</p>
            <p><strong>Note:</strong> Face registration is required before an employee can mark their attendance via face scan.</p>
          </div>
        </div>

        {/* Section 4 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <CalendarCheck className="text-amber-600" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">4. Attendance & Monitoring</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> Employees log in daily and click "Mark Attendance" via the Face Scan page.</p>
            <p><strong>Step 2:</strong> You can view all daily punches in the <strong>Attendance</strong> tab.</p>
            <p><strong>Step 3:</strong> If an employee forgets to punch out, you can manually correct their time logs from the admin panel.</p>
            <p><strong>Live Monitor:</strong> Optionally view who is currently inside the office.</p>
          </div>
        </div>

        {/* Section 5 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
              <Wallet className="text-rose-600" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">5. Payroll & Salary Generation</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> At the end of the month, go to the <strong>Payroll</strong> tab.</p>
            <p><strong>Step 2:</strong> The system automatically calculates total present days, leaves, and overtime based on attendance data.</p>
            <p><strong>Step 3:</strong> Review the calculated amounts, add any bonuses or deductions, and generate the final Salary Slip.</p>
            <p><strong>Step 4:</strong> Employees can download their payslips from their own dashboard.</p>
          </div>
        </div>

        {/* Section 6 */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center">
              <Activity className="text-cyan-600" size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">6. Reports & Analytics</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-600">
            <p><strong>Step 1:</strong> Check the <strong>Dashboard</strong> for quick daily insights (Total present, absentees).</p>
            <p><strong>Step 2:</strong> Go to the <strong>Reports</strong> tab to generate detailed PDF or Excel exports for compliance.</p>
            <p><strong>Invoices:</strong> View your own subscription plan invoices under the <strong>Invoices</strong> tab.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guide;
