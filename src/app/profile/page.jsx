
import Link from 'next/link';

export default function Profile() {
  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 via-white to-pink-200 flex items-center justify-center p-4">

      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center w-full max-w-md border border-pink-100">

        <p className="text-sm text-pink-400 font-medium mb-3 tracking-wider">
          WELCOME TO MY PERSONAL PROFILE
        </p>

        <h1 className="text-3xl font-bold text-pink-500 mb-6">
          My Profile
        </h1>

        {/* Profile Picture */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmegTH9J8te54Z1jYy5HhRCGicXQ7GihtH2iWFWeMtQ8uhKKlO6a1SYTU&s=10"
          alt="Dwanah Kate Deocampo"
          className="w-40 h-40 object-cover rounded-full mx-auto mb-6 border-4 border-pink-300 shadow-lg hover:scale-105 transition duration-300"
        />

        <h2 className="text-xl font-bold text-pink-500">
          DWANAH KATE DEOCAMPO
        </h2>

        <p className="text-pink-400 mt-2 mb-3">
          BSIT Student
        </p>

        <p className="text-gray-500 text-sm mb-6 leading-relaxed">
          Hello! Welcome to my profile. I am a BSIT student
          who enjoys learning new things and exploring technology.
        </p>

        <Link
          href="/"
          className="inline-block bg-pink-400 text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-pink-500 hover:scale-105 transition duration-300"
        >
          Go Home
        </Link>

      </div>

    </div>
  );
}
