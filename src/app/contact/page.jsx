
import Link from 'next/link';

export default function Contact() {
  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 via-white to-pink-200 flex items-center justify-center p-4">

      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center w-full max-w-md border border-pink-100">

        <p className="text-sm text-pink-400 font-medium mb-3 tracking-wider">
          LET'S CONNECT
        </p>

        <h1 className="text-3xl font-bold text-pink-500 mb-6">
          Contact Me
        </h1>

        <div className="bg-pink-50 rounded-2xl p-5 mb-6">

          <h2 className="text-xl font-bold text-pink-500 mb-3">
            DWANAH KATE DEOCAMPO
          </h2>

          <p className="text-pink-400 text-lg mb-3">
            BSIT Student
          </p>

          <div className="border-t border-pink-200 pt-4">

            <p className="text-sm text-pink-500 font-semibold mb-2">
              EMAIL ADDRESS
            </p>

            <a
              href="mailto:dwanahkate.deocampo@hcdc.edu.ph"
              className="text-pink-400 text-sm hover:text-pink-600 transition duration-300"
            >
              dwanahkate.deocampo@hcdc.edu.ph
            </a>

          </div>

        </div>

        <p className="text-gray-500 text-sm mb-6">
          Feel free to reach out through my email. I'd be happy to connect!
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
