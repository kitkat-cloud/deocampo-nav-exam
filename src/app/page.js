import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-pink-100 via-white to-pink-200 gap-6 px-4">

      <div className="bg-white shadow-2xl rounded-3xl p-10 text-center max-w-lg w-full border border-pink-100">

        <h1 className="text-4xl font-extrabold text-pink-500 mb-4">
          Welcome to My Website
        </h1>

        <p className="text-xl font-semibold text-pink-400 mb-8">
          DWANAH KATE DEOCAMPO
        </p>

        <div className="flex flex-col gap-4">

          <Link
            href="/profile"
            className="bg-pink-400 text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-pink-500 hover:scale-105 transition duration-300"
          >
            Go to Profile
          </Link>

          <Link
            href="/contact"
            className="bg-white text-pink-500 border-2 border-pink-400 px-8 py-3 rounded-full font-bold shadow-md hover:bg-pink-50 hover:scale-105 transition duration-300"
          >
            Go to Contact
          </Link>

        </div>

        <p className="text-sm text-pink-300 mt-8">
          © 2026 My Personal Website
        </p>

      </div>
    </div>
  );
}