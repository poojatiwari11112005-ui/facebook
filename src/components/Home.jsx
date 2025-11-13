import React from 'react'

export default function Home() {
  return (
    <div className="bg-[#dfe3ee] flex flex-col lg:flex-row justify-center items-center h-screen w-full px-4">
    
      <div className="left text-center lg:text-left lg:w-1/2 px-2 lg:px-8 mb-8 lg:mb-0">
        <h1 className="text-blue-600 text-[40px] sm:text-[36px] md:text-[40px] font-bold mb-2">
          facebook
        </h1>
        <h3 className="font-mono text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] font-semibold leading-snug">
          Facebook helps you connect and share <br className="hidden sm:block" />
          with the people in your life.
        </h3>
      </div>

      <div className="right bg-white shadow-lg rounded-md w-full sm:w-[90%] md:w-[380px] lg:w-[400px] p-6 flex flex-col">
        <input
          type="text"
          placeholder="Enter email or phone number"
          className="border border-gray-300 p-3 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 p-3 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-[18px] py-2 rounded-md transition-all duration-200">
          Log In
        </button>

        <span className="text-blue-600 text-center mt-3 hover:underline cursor-pointer">
          Forgotten password?
        </span>

        <hr className="my-4" />

        <button className="bg-green-500 hover:bg-green-600 text-white font-semibold text-[17px] py-3 rounded-md transition-all duration-200">
          Create new account
        </button>
      </div>
    </div>
  )
}
