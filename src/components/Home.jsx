// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const [username, setUsername] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (username.trim()) {
//       navigate(`/dashboard/${username}`);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen w-screen bg-[#0f172a] text-white">
//       <div className="text-center -mt-12">
//         <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
//           Track your GitHub journey, one commit at a time 🚀
//         </h2>
//         <p className="mt-3 text-lg text-gray-300 italic">
//           Small commits. Big impact. Keep pushing forward !
//         </p>
//       </div>
//       <div className="bg-[#1e293b] p-10 rounded-2xl shadow-2xl w-[400px] text-center">
//         <h1 className="text-2xl font-bold mb-6">🔍 Enter GitHub Username</h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="e.g. torvalds"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#0f172a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <button
//             type="submit"
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition"
//           >
//             View Profile
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      navigate(`/dashboard/${username}`);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen w-screen bg-[#0f172a] text-white px-4 md:px-8 gap-12">
      {/* Left Section - Heading */}
      <div className="max-w-xl text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent leading-tight">
          Track your GitHub journey, <br className="hidden md:block" />
          one commit at a time 🚀
        </h2>
        <p className="mt-4 text-base md:text-lg text-gray-300 italic">
          Small commits. Big impact. Keep pushing forward!
        </p>
      </div>

      {/* Right Section - Card */}
      <div className="bg-[#1e293b] p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-xl md:text-2xl font-bold mb-6">
          🔍 Enter GitHub Username
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="e.g. torvalds"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#0f172a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition"
          >
            View Profile
          </button>
        </form>
      </div>
    </div>
  );
}
