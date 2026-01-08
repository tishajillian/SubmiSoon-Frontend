export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-primary px-4 py-8">
            <h1 className="text-6xl font-bold text-white mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
            <p className="text-lg text-white mb-8">The page you are looking for does not exist.</p>      
        </div>
    );
}