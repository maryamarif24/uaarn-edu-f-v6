import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const DarkCommunitySection: React.FC = () => {

  return (
    <div className="min-h-screen bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 text-blue-600">
      <div className="w-full mx-auto">
        {/* Header */}
        <header className="mb-12 w-full text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-slate-900 mb-4">
            Join the <span className="text-blue-600">Community</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-7">
            <Link href="/">
              <span className="font-semibold hover:text-blue-600">UAARN </span>
            </Link>
            is the trusted website for learners.
          </p>
        </header>

        {/* Content */}
        <div className="flex flex-col md:flex-row w-full items-center justify-between px-4 md:px-12 lg:px-20 space-y-10 md:space-y-0 md:space-x-6">
          {/* GitHub Section */}
          <div className="flex flex-col border border-slate-400 rounded-2xl py-5 px-8 md:px-10 h-auto text-center w-full md:w-1/3">
            <p className="font-sans text-lg sm:text-xl font-bold">Among 1% of Top Developers</p>
            <p className="text-4xl sm:text-5xl mt-5 font-extrabold text-black">487</p>
            <p className="text-base">Stars on GitHub</p>
            <div className="flex items-center justify-center space-x-4 mt-5">
              <a href="https://github.com/maryamarif24">
                <Image
                  src="/PFP-01.jpg"
                  alt=""
                  width={60}
                  height={60}
                  className="rounded-full"
                />
              </a>
              <a href="https://github.com/TahirahWebDev">
                <Image
                  src="/tahirah.jpg"
                  alt=""
                  width={60}
                  height={60}
                  className="rounded-full"
                />
              </a>
              <a href="https://github.com/Mehak-Akram">
                <Image
                  src="/mehak.jpg"
                  alt=""
                  width={60}
                  height={60}
                  className="rounded-full"
                />
              </a>
            </div>
          </div>

          {/* Registered Users Section */}
          <div className="flex flex-col border border-slate-400 rounded-2xl py-5 px-8 md:px-10 h-auto text-center w-full md:w-1/3">
            <p className="font-sans text-lg sm:text-xl font-bold">+1.2K Satisfied Users</p>
            <p className="text-4xl sm:text-5xl mt-5 font-extrabold text-black">1.2K</p>
            <p className="text-base">Registered Users</p>
            <div className="mt-6 text-center">
              <Link
                href="/sign-in"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base sm:text-lg px-5 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                Register Yourself
              </Link>
            </div>
          </div>

          {/* LinkedIn Followers Section */}
          <div className="flex flex-col border border-slate-400 rounded-2xl py-5 px-8 md:px-10 h-auto text-center w-full md:w-1/3">
            <p className="font-sans text-lg sm:text-xl font-bold">+1K LinkedIn Followers</p>
            <p className="text-4xl sm:text-5xl mt-5 font-extrabold text-black">1.2K</p>
            <p className="text-base">LinkedIn Followers</p>
            <div className="mt-6 text-center">
              <a
                href="https://www.linkedin.com/company/nexa-agent/"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base sm:text-lg px-5 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DarkCommunitySection;
