import {
  LogOut,Target, Search,BadgeDollarSign, WandSparkles ,ClipboardList,TriangleAlert,MessageCircleMore,Wallet,CheckCircle
} from "lucide-react";
export default function CheckOutPage() {
  return (
       <>
      <div>{/* First Section */}</div>
      <div className="min-h-screen bg-[#f8fafc] px-4 md:px-8 py-10">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

    {/* LEFT SIDE */}
    <div className="lg:col-span-2 space-y-6">
<div className="w-full bg-white rounded-[20px] sm:rounded-[24px] md:rounded-[30px] p-5 sm:p-6 md:p-8 shadow-sm border border-gray-100">
  
  {/* Header */}
  <div className="flex items-center gap-3 sm:gap-4 mb-6 md:mb-8">
    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cyan-100 flex items-center justify-center">
      <span className="text-cyan-600 font-semibold text-sm sm:text-base">
        1
      </span>
    </div>
    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">
      Customer Information
    </h2>
  </div>

  {/* Form */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
    
    {/* Full Name */}
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        Full Name
      </label>

      <input
        type="text"
        placeholder="John Doe"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-300 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

    {/* Email */}
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        Email Address
      </label>

      <input
        type="email"
        placeholder="john@example.com"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

    {/* Country */}
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        Country
      </label>

      <input
        type="text"
        placeholder="United States"
        className=" text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

    {/* Phone */}
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        Phone Number (optional)
      </label>

      <input
        type="tel"
        placeholder="+1 (555) 000-0000"
        className=" text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

  </div>
  </div>
   <div>{/* Second Section */}</div>
  <div className="w-full bg-white rounded-[20px] sm:rounded-[24px] md:rounded-[30px] p-5 sm:p-6 md:p-8 shadow-sm border border-gray-100 mt-6">

  {/* Header */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8">
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cyan-100 flex items-center justify-center">
        <span className="text-cyan-600 font-semibold text-sm sm:text-base">
          2
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">
        Payment Method
      </h2>
    </div>

    <div className="flex items-center gap-3 text-gray-400">
      <ClipboardList size={18} />
      <TriangleAlert size={18} />
      <MessageCircleMore size={18} />
    </div>
  </div>

  {/* Payment Tabs */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
    <button className="h-14 rounded-2xl border-2 border-cyan-500 bg-cyan-50 text-cyan-600 font-semibold flex items-center justify-center gap-2">
      <Search size={20} />
      Credit Card
    </button>

    <button className="h-14 rounded-2xl border border-gray-200 text-gray-600 font-semibold flex items-center justify-center gap-2">
      <Wallet size={20} />
      Digital Wallet
    </button>
  </div>

  {/* Card Number */}
  <div className="mb-6">
    <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
      Card Number
    </label>

    <div className="relative">
      <input
        type="text"
        placeholder="0000 0000 0000 0000"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 pr-12 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />

      <Search
        size={22}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  </div>

  {/* Expiry & CVV */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-6">
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        Expiry Date
      </label>

      <input
        type="text"
        placeholder="MM / YY"
        className=" text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        CVV
      </label>

      <input
        type="text"
        placeholder="123"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>
  </div>

  {/* Cardholder Name */}
  <div>
    <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
      Cardholder Name
    </label>

    <input
      type="text"
      placeholder="John Doe"
      className=" text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
    />
  </div>
</div>

<div>{/* Third Section */}</div>
<div className="w-full  bg-white rounded-[20px] sm:rounded-[24px] md:rounded-[30px] p-5 sm:p-6 md:p-8 shadow-sm border border-gray-100 mt-6">

  {/* Header */}
  <div className="flex items-center gap-3 sm:gap-4 mb-6 md:mb-8">
    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cyan-100 flex items-center justify-center">
      <span className="text-cyan-600 font-semibold text-sm sm:text-base">
        3
      </span>
    </div>

    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">
      Billing Address
    </h2>
  </div>

  {/* Street Address */}
  <div className="mb-6">
    <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
      Street Address
    </label>

    <input
      type="text"
      placeholder="123 Flowix St"
      className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
    />
  </div>

  {/* City & ZIP */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
    
    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        City
      </label>

      <input
        type="text"
        placeholder="San Francisco"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

    <div>
      <label className="block text-sm sm:text-base text-gray-600 font-medium mb-2">
        ZIP / Postal Code
      </label>

      <input
        type="text"
        placeholder="94103"
        className="text-gray-500 w-full h-12 sm:h-14 px-4 rounded-xl sm:rounded-2xl border border-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-cyan-500"
      />
    </div>

  </div>
</div>
{/* Terms & Conditions */}
<div className="w-full mt-6">

  <label className="flex items-start gap-3 text-sm sm:text-base text-gray-600">
    <input
      type="checkbox"
      className="mt-1 h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
    />

    <span>
      I agree to the{" "}
      <a href="#" className="text-cyan-600 hover:underline">
        Terms of Service
      </a>{" "}
      and{" "}
      <a href="#" className="text-cyan-600 hover:underline">
        Privacy Policy
      </a>.
    </span>
  </label>
    </div>
  {/* Generate Scope Button */}
  <button className="w-full mt-6 bg-cyan-600 hover:bg-cyan-700 text-white py-3 sm:py-4 rounded-2xl text-lg sm:text-xl font-semibold transition flex items-center justify-center gap-2">
    <WandSparkles size={20} />
    Generate Scope
  </button>

  {/* Security Features */}
  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-6 text-sm text-gray-500">

    <div className="flex items-center gap-2">
      <LogOut size={16} />
      <span>256-bit SSL</span>
    </div>

    <div className="flex items-center gap-2">
      <Search size={16} />
      <span>PCI Compliant</span>
    </div>

    <div className="flex items-center gap-2">
      <BadgeDollarSign size={16} />
      <span>Secure Payment</span>
    </div>


 <div className="flex items-center gap-2">
      <span>|</span>
      <span> Powered by Stripe</span>
    </div>
  </div>
</div>
</div> {/* LEFT SIDE END */}

{/* Order Summary */}
{/* RIGHT SIDE */}
<div className="lg:col-span-1">
<div className="w-full bg-white rounded-[24px] border border-gray-200 p-6 shadow-sm sticky top-6">

  <h2 className="text-2xl font-bold text-slate-800 mb-6">
    Order Summary
  </h2>

  {/* Plan Info */}
  <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center">
      <Target size={24} className="text-cyan-600" />
    </div>

    <div>
      <h3 className="font-bold text-slate-800 text-lg">
        FlowixPro Starter
      </h3>

      <p className="text-gray-500 text-sm">
        Monthly Billing
      </p>

      <span className="inline-block mt-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
        ACTIVE PLAN
      </span>
    </div>
  </div>

  <hr className="my-6" />

  {/* Pricing */}
  <div className="space-y-4">
    <div className="flex justify-between text-gray-600">
      <span>Subtotal</span>
      <span>$9.00</span>
    </div>

    <div className="flex justify-between text-gray-600">
      <span>Tax</span>
      <span>$0.00</span>
    </div>
  </div>

  <hr className="my-6" />

  {/* Total */}
  <div className="flex justify-between items-center">
    <div>
      <h3 className="font-bold text-slate-800 text-2xl">
        Total Amount
      </h3>

      <p className="text-sm text-gray-400 mt-1">
        Billed monthly. Cancel anytime.
      </p>
    </div>

    <span className="text-4xl font-bold text-slate-800">
      $9.00
    </span>
  </div>

  {/* Trial Box */}
  <div className="mt-6 bg-gray-50 rounded-2xl p-4 flex gap-3">
    <CheckCircle
      size={18}
      className="text-cyan-500 mt-1 flex-shrink-0"
    />

    <p className="text-sm text-gray-600">
      <span className="font-semibold text-slate-800">
        14-Day Free Trial included.
      </span>{" "}
      You won't be charged until your trial ends.
    </p>
</div>
</div>
{/* Help Text */}
<div className="text-center mt-6">
  <p className="text-gray-400 text-sm">
    Need help with your order?
  </p>

  <p className="text-sm mt-1">
    <a
      href="#"
      className="text-cyan-600 hover:underline font-medium"
    >
      Contact support
    </a>{" "}
    <span className="text-gray-400">or check our</span>{" "}
    <a
      href="#"
      className="text-cyan-600 hover:underline font-medium"
    >
      FAQ
    </a>
  </p>
    </div> {/* RIGHT SIDE */}
  </div> {/* Grid */}
</div> {/* Container */}
</>
);
}
 

