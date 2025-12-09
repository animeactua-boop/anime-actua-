import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-9xl font-black text-slate-800 mb-4">404</h1>
            <h2 className="text-4xl font-bold text-white mb-6">Page Not Found</h2>
            <p className="text-xl text-slate-400 max-w-lg mb-8">
                Oops! The page you are looking for seems to have vanished into the void (or maybe it got isekai'd).
            </p>
            <Link
                href="/"
                className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-red-600/30"
            >
                Return Home
            </Link>
        </div>
    );
}
