import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#f5f1ea] text-black">
      <div className="max-w-2xl text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
          404 Error
        </p>

        <img
            src="/coffeeBrewing.jpeg"
            alt="Coffee brewing icon"
            className="w-38 h-38 mx-auto mb-4 opacity-70 mix-blend-multiply"
        />

        <h1 className="text-5xl sm:text-6xl font-bold mb-4">
          This page is still brewing...
        </h1>

        <p className="text-lg sm:text-xl text-gray-700 mb-6">
          We could not find the page you were looking for.
        </p>

        <p className="text-base text-gray-600 mb-10">
          Head back to Study Spotter to explore coffee shops, study-friendly
          spaces, and local favorites around Athens.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <Link
            href="/"
            className="px-7 py-3 rounded-md font-semibold bg-amber-500 text-black 
            hover:bg-amber-400 transition-all duration-200 shadow-md"
          >
            Back to Home
          </Link>

          <Link
            href="/home"
            className="px-7 py-3 rounded-md font-semibold border-2 border-black text-black 
            hover:bg-black hover:text-white transition-all duration-200"
          >
            Find a Study Spot
          </Link>
        </div>
      </div>
    </main>
  );
}