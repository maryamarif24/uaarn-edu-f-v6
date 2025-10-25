"use client";

import Link from "next/link";
import { X } from "lucide-react";

export default function PlansModal({ onCloseAction }: { onCloseAction: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-3 sm:px-6">
      <div className="bg-white rounded-2xl shadow-2xl px-5 sm:px-8 md:px-10 py-8 sm:py-10 w-full sm:w-[90%] md:w-[85%] max-w-6xl relative overflow-y-auto max-h-[90vh]">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center text-gray-800 font-sans">
          Choose Your Plan
        </h2>

        {/* Plans */}
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 sm:gap-8 flex-wrap">
          {/* Free Plan */}
          <div className="w-full sm:w-[45%] md:w-[30%] min-w-[250px] flex flex-col justify-between border-2 border-slate-200 
                          px-5 sm:px-6 py-6 sm:py-8 rounded-xl hover:scale-105 hover:border-blue-400 
                          hover:shadow-lg hover:bg-slate-50 transition-all duration-300 h-full sm:h-[520px] md:h-[560px] lg:h-[580px]">
            <div>
              <h3 className="font-bold text-2xl sm:text-3xl font-serif mb-4 text-center">Free Plan</h3>
              <p className="mb-5 text-[1rem] sm:text-[1.1rem] text-green-500 text-center">
                $0/month – Ideal for individuals
              </p>
              <ul className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-1 text-center sm:text-left">
                <li>✔️ Access to basic AI tutoring</li>
                <li>✔️ Up to 5 lessons per week</li>
                <li>✔️ Basic progress tracking</li>
                <li>✔️ Community support</li>
              </ul>
            </div>
            <Link href="/sign-in" className="flex justify-center mt-8">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-700 
                                 text-white py-2.5 px-5 sm:px-6 rounded-xl font-medium shadow-md 
                                 hover:shadow-lg hover:from-blue-500 hover:to-indigo-600 
                                 transition-all duration-300 text-sm sm:text-base">
                Get Started
              </button>
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="w-full sm:w-[45%] md:w-[30%] min-w-[250px] flex flex-col justify-between border-2 border-slate-200 
                          px-5 sm:px-6 py-6 sm:py-8 rounded-xl hover:scale-105 hover:border-purple-500 
                          hover:shadow-lg hover:bg-slate-50 transition-all duration-300 h-full sm:h-[520px] md:h-[560px] lg:h-[580px]">
            <div>
              <h3 className="font-bold text-2xl sm:text-3xl font-serif mb-4 text-center">Pro Plan</h3>
              <p className="mb-5 text-[1rem] sm:text-[1.1rem] text-green-500 text-center">
                $10/month – For Students & Teachers
              </p>
              <ul className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-1 text-center sm:text-left">
                <li>✔️ Unlimited AI tutoring sessions</li>
                <li>✔️ Advanced progress analytics</li>
                <li>✔️ Custom learning paths</li>
                <li>✔️ Priority email support</li>
                <li>✔️ Export reports</li>
                <li>✔️ Ad-free experience</li>
                <li>✔️ Offline lesson access</li>
                <li>✔️ Personalized recommendations</li>
              </ul>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-indigo-700 
                               text-white py-2.5 px-5 sm:px-6 rounded-xl font-medium shadow-md 
                               hover:shadow-lg hover:from-blue-500 hover:to-indigo-600 
                               transition-all duration-300 mt-8 mx-auto text-sm sm:text-base">
              Start Free Trial
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="w-full sm:w-[45%] md:w-[30%] min-w-[250px] flex flex-col justify-between border-2 border-slate-200 
                          px-5 sm:px-6 py-6 sm:py-8 rounded-xl hover:scale-105 hover:border-pink-500 
                          hover:shadow-lg hover:bg-slate-50 transition-all duration-300 h-full sm:h-[520px] md:h-[560px] lg:h-[580px]">
            <div>
              <h3 className="font-bold text-2xl sm:text-3xl font-serif mb-4 text-center">Enterprise</h3>
              <p className="mb-5 text-[1rem] sm:text-[1.1rem] text-green-500 text-center">
                Custom solutions for large organizations
              </p>
              <ul className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-1 text-center sm:text-left">
                <li>✔️ Unlimited everything</li>
                <li>✔️ Dedicated account manager</li>
                <li>✔️ Custom integrations</li>
                <li>✔️ Advanced analytics dashboard</li>
                <li>✔️ SSO & SAML support</li>
                <li>✔️ 24/7 phone support</li>
                <li>✔️ Custom branding</li>
                <li>✔️ API access</li>
              </ul>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-indigo-700 
                               text-white py-2.5 px-5 sm:px-6 rounded-xl font-medium shadow-md 
                               hover:shadow-lg hover:from-blue-500 hover:to-indigo-600 
                               transition-all duration-300 mt-8 mx-auto text-sm sm:text-base">
              Contact Sales
            </button>
          </div>
        </div>

        {/* Close button */}
        <X
          onClick={onCloseAction}
          className="absolute top-5 right-5 text-gray-500 hover:text-gray-800 w-6 sm:w-7 h-6 sm:h-7 cursor-pointer transition"
        />
      </div>
    </div>
  );
}
