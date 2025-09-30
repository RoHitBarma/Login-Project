import React from "react";

const Welcome = () => {
  const userName = localStorage.getItem("userName") || "Guest";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6">
      {/* Welcome Section */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        Welcome, <span className="text-yellow-300">{userName} 🎉</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-100 mb-8">
        We’re glad to have you here!
      </p>

      {/* Notes Section */}
      <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-6 max-w-2xl w-full">
        <h2 className="text-2xl font-bold mb-3">📌 Project Notes</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            This project includes a **complete authentication system** with{" "}
            <span className="font-semibold">register</span> and{" "}
            <span className="font-semibold">login</span> features.
          </li>
          <li>
            We set up a proper <span className="font-semibold">backend</span>{" "}
            using <span className="italic">Express.js</span>, MongoDB, and JWT
            for secure authentication.
          </li>
          <li>
            Frontend is built with <span className="font-semibold">React</span>{" "}
            and <span className="font-semibold">Tailwind CSS</span> for a clean
            and responsive UI.
          </li>
          <li>
            User details (like <span className="italic">username</span>) are
            saved and displayed here after login.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Welcome;
