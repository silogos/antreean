import { createFileRoute } from '@tanstack/react-router'
import { getDoctorQueueAction } from '../server/actions'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/doctor/$doctorId')({
  component: DoctorPage,
  loader: async ({ params }) => {
    const data = await getDoctorQueueAction({ data: params.doctorId })
    return {
      doctorId: params.doctorId,
      initialQueue: data,
    }
  },
})

function DoctorPage() {
  const { doctorId, initialQueue } = Route.useLoaderData()
  

  return (
    <div className="min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Antrian Dokter (ID: {doctorId})
            </h1>
            <Link to="/" className="text-indigo-600 hover:text-indigo-800">
                &larr; Kembali ke Home
            </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow shadow-sm rounded-lg overflow-hidden">
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {initialQueue.length === 0 ? (
                <li className="p-4 text-center text-gray-500 dark:text-gray-400">
                    Belum ada antrian saat ini.
                </li>
            ) : (
                initialQueue.map((item) => (
                <li key={item.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <div className="flex justify-between items-center">
                    <div>
                        <span className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            No. Antrian
                        </span>
                        <div className="text-3xl font-extrabold text-indigo-600">
                            {String(item.queueNumber).padStart(3, '0')}
                        </div>
                    </div>
                    
                    <div className="flex-1 ml-8">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.patientName || 'Tanpa Nama'}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            {item.patientPhone}
                        </div>
                    </div>

                    <div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                            ${item.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' : ''}
                            ${item.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                            ${item.status === 'cancelled' ? 'bg-red-100 text-red-800' : ''}
                        `}>
                            {item.status}
                        </span>
                    </div>
                    </div>
                </li>
                ))
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
