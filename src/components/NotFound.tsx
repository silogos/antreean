import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center space-y-8">
        <div>
          <h2 className="mt-6 text-9xl font-extrabold text-indigo-600 dark:text-indigo-500">
            404
          </h2>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            Halaman tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Maaf, kami tidak dapat menemukan halaman yang Anda cari.
          </p>
        </div>
        <div className="mt-5">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  )
}
