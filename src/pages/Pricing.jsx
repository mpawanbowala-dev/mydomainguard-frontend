import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; // යූසර්ගේ ID එක ගන්න AuthContext එක ගන්නවා

const Pricing = () => {
  const { user } = useAuth(); // දැනට ලොග් වෙලා ඉන්න යූසර්ව ගන්නවා

  useEffect(() => {
    // සයිට් එක ලෝඩ් වෙද්දී Paddle එක සූදානම් කිරීම (ඔයාගේ ඇත්ත Vendor ID එක මෙතනට දාන්න ඕනේ)
    if (window.Paddle) {
      window.Paddle.Setup({ vendor: 123456 }); // 123456 වෙනුවට ඔයාගේ Paddle Vendor ID එක දාන්න
    }
  }, []);

  // පේමන්ට් බොක්ස් එක ඕපන් කරන ෆන්ක්ෂන් එක
  const handleUpgrade = (planId) => {
    if (!user) {
      alert("Please sign in to upgrade your plan.");
      return;
    }

    if (window.Paddle) {
      window.Paddle.Checkout.open({
        product: planId, // මිලදී ගන්න පැකේජ් එකේ ID එක
        email: user.email, // යූසර්ගේ ඊමේල් එක ඔටෝමැටික් ෆිල් වෙන්න
        passthrough: user._id || user.id, // Backend එකට යවන යූසර් ID එක
        successCallback: function (data) {
          alert("Payment Successful! Your plan is being upgraded.");
          window.location.href = "/dashboard"; // ගෙවලා ඉවර වුණාම Dashboard එකට යවනවා
        },
        closeCallback: function (data) {
          console.log("Checkout closed");
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Simple, Transparent Pricing for MyDomainGuard
        </h2>
        <p className="mt-4 text-xl text-gray-500">
          Choose the perfect plan to keep track of your clients' domains without any hassle.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3 items-center">
        
        {/* Free Plan */}
        <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 flex flex-col h-full">
          <h3 className="text-2xl font-semibold text-gray-900">Free</h3>
          <p className="mt-4 text-gray-500 flex-grow">Perfect for getting started and testing the waters.</p>
          <p className="mt-8">
            <span className="text-4xl font-extrabold text-gray-900">$0</span>
            <span className="text-base font-medium text-gray-500">/mo</span>
          </p>
          <ul className="mt-8 space-y-4 mb-8">
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Track up to 3 Domains
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Automated Email Alerts
            </li>
          </ul>
          <button className="mt-auto w-full bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-md cursor-not-allowed">
            Current Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-white rounded-lg shadow-xl p-8 border-2 border-blue-500 transform lg:scale-105 relative flex flex-col h-full">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide uppercase shadow-sm">
              Most Popular
            </span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mt-4">Pro</h3>
          <p className="mt-4 text-gray-500 flex-grow">For freelancers and small agencies managing multiple clients.</p>
          <p className="mt-8">
            <span className="text-4xl font-extrabold text-gray-900">$0.99</span>
            <span className="text-base font-medium text-gray-500">/mo</span>
          </p>
          <ul className="mt-8 space-y-4 mb-8">
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Track up to 100 Domains
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Automated Email Alerts
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Priority Support
            </li>
          </ul>
          {/* මෙතන product අංකය ඔයාගේ Paddle Dashboard එකේ Pro පැකේජ් එකේ අංකයට මාරු කරන්න */}
          <button 
            onClick={() => handleUpgrade(800123)} 
            className="mt-auto w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 transition-colors shadow-md"
          >
            Upgrade to Pro
          </button>
        </div>

        {/* Unlimited Plan */}
        <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 flex flex-col h-full">
          <h3 className="text-2xl font-semibold text-gray-900">Unlimited</h3>
          <p className="mt-4 text-gray-500 flex-grow">For established agencies and power users.</p>
          <p className="mt-8">
            <span className="text-4xl font-extrabold text-gray-900">$2.49</span>
            <span className="text-base font-medium text-gray-500">/mo</span>
          </p>
          <ul className="mt-8 space-y-4 mb-8">
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Unlimited Domains
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> Automated Email Alerts
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2 font-bold">✔</span> 24/7 Premium Support
            </li>
          </ul>
          {/* මෙතන product අංකය ඔයාගේ Paddle Dashboard එකේ Unlimited පැකේජ් එකේ අංකයට මාරු කරන්න */}
          <button 
            onClick={() => handleUpgrade(800124)} 
            className="mt-auto w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors"
          >
            Upgrade to Unlimited
          </button>
        </div>

      </div>
    </div>
  );
};

export default Pricing;