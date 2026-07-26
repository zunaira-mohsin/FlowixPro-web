import {  LogOut, Search,BadgeDollarSign, WandSparkles  } from "lucide-react";

export default function PricingPage() {
  const features = [
    "AI Requirement Analysis",
    "Project Scope",
    "Missing Info Detection",
    "Suggested Questions",
    "Unlimited Dashboard Access",
    "Priority Support",
    "Project Summary",
    "Included & Not Included",
    "Risk Alerts",
    "Copy Ready Results",
    "Future Updates",
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-12">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 text-center leading-tight">
  Upgrade Your FlowixPro Experience
</h1>
      <p className="text-gray-500 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 text-center max-w-2xl">
  Unlocking unlimited AI-powered project analysis and premium features.
</p>

      <div className="relative mt-10">
        <div className="absolute inset-0 rounded-[40px] bg-white/10 blur-3xl"></div>

       
        <div className="relative bg-white rounded-[24px] sm:rounded-[35px] w-full max-w-4xl shadow-2xl overflow-hidden">
            <div className="p-5 sm:p-8 md:p-10">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">
  FlowixPro Starter Plan
</h2>
                <p className="text-gray-500 mt-2">
                  Professional tools for growing teams
                </p>
              </div>
              <span className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm w-fit">
  14-DAY FREE TRIAL
</span>
            </div>

            <div className="mt-10">
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-800">
  USD $9
  <span className="text-lg sm:text-xl md:text-2xl text-gray-400 font-normal">
    {" "} / month
  </span>
</h3>

              <p className="text-gray-400 mt-4">Monthly billing</p>
            </div>
          </div>

          <hr />

          <div className="p-10">
            <h4 className="font-bold text-xl text-slate-800 mb-8">
              Features included in Starter:
            </h4>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {features.map((item) => (
               <div key={item} className="flex items-center gap-3 text-sm sm:text-base">
                  <span className="text-cyan-500 text-xl">✓</span>
                  <span className="text-gray-600">{item}</span>
                </div>
              ))}
            </div>
<button className="w-full mt-10 bg-cyan-600 hover:bg-cyan-700 text-white py-3 sm:py-4 rounded-2xl text-lg sm:text-xl font-semibold transition flex items-center justify-center gap-2">
  <WandSparkles size={22} />
  Generate Scope
</button>

            <p className="text-center text-gray-400 mt-6">
              No commitment. Cancel anytime in your settings.
            </p>
          </div>

          <hr />

        
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-8 md:gap-12 p-5 sm:p-6 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <LogOut size={18} />
              Cancel Anytime
            </div>

            <div className="flex items-center gap-2">
              <Search size={18} />
              Secure Payment
            </div>

            <div className="flex items-center gap-2">
              <BadgeDollarSign size={18} />
              No Hidden Charges
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-500 text-xs sm:text-sm mt-6 text-center">
  Questions? Contact our support team
</p>
    </div>
  );
}