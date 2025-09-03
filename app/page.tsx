import React from "react";
import Image from "next/image";

const Homepage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/flowers-bg.jpg')] bg-cover bg-center bg-fixed px-6">
      <div className="flex flex-col md:flex-row items-center md:items-start max-w-4xl bg-green-500 backdrop-blur-sm rounded-2xl p-8">

        {/* Foto Profil */}
        <Image
          src="/profile.jpg"
          alt="Profile"
          width={160}
          height={160}
          className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-md"
        />

        {/* Teks Profil */}
        <div className="mt-6 md:mt-0 md:ml-8 text-center md:text-left">
          <h1 className="text-3xl font-bold text-white">Hi, I’m Danendra</h1>
          <h2 className="text-lg text-yellow-200 mt-2">A Junior Frontend Developer</h2>
          <p className="text-gray-100 mt-4 leading-relaxed max-w-md">
            I craft the digital experiences users see and interact with. From beautiful layouts to responsive designs,
            I turn ideas into engaging, user-friendly interfaces that work seamlessly across all devices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
