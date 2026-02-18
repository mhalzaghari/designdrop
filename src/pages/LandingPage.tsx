import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">DesignDrop</h1>
      <p className="text-lg text-gray-500 mb-8">
        Generate a complete design system in minutes.
      </p>
      <Link
        to="/create"
        className="px-8 py-3.5 rounded-xl text-[15px] font-semibold bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98] shadow-sm transition-all duration-150"
      >
        Get Started
      </Link>
    </div>
  );
}

