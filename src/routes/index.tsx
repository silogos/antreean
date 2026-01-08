import { createFileRoute } from '@tanstack/react-router'
import { createQueueAction, getDoctorsAction } from '../server/actions'

import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useServerFn } from '@tanstack/react-start'

export const Route = createFileRoute('/')({
  component: Home,
  loader: async () => {
    return {
      doctors: await getDoctorsAction(),
    }
  },
})

function Home() {
  const { doctors } = Route.useLoaderData()
  const createQueue = useServerFn(createQueueAction)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    doctorId: '',
  })

  const [result, setResult] = useState<{
    queueNumber: number
    doctorName: string
    patientName: string
  } | null>(null)

  const mutation = useMutation({
    mutationFn: async () => {
      if (!formData.doctorId) throw new Error('Pilih dokter')
      return await createQueue({
        data: {
          patientName: formData.name,
          patientPhone: formData.phone,
          doctorId: Number(formData.doctorId),
        },
      })
    },
    onSuccess: (data) => {
      setResult({
        queueNumber: data.queue.queueNumber,
        doctorName: data.doctor?.name || '',
        patientName: formData.name,
      })
    },
    onError: (error) => {
      alert('Gagal mengambil antrian: ' + error)
    },
  })

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Antrian Klinik
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Ambil nomor antrian anda sekarang
          </p>
        </div>

        {!result ? (
          <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault()
                mutation.mutate()
              }}
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Nama Pasien
                </label>
                <div className="mt-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Nomor Telepon
                </label>
                <div className="mt-1">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="doctor"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Pilih Dokter
                </label>
                <div className="mt-1">
                  <select
                    id="doctor"
                    name="doctor"
                    required
                    value={formData.doctorId}
                    onChange={(e) =>
                      setFormData({ ...formData, doctorId: e.target.value })
                    }
                    className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:text-white"
                  >
                    <option value="">-- Pilih Dokter --</option>
                    {Array.isArray(doctors) && doctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  {mutation.isPending ? 'Memproses...' : 'Ambil Antrian'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Nomor Antrian Anda
            </h2>
            <div className="text-6xl font-extrabold text-indigo-600 mb-4">
              {String(result.queueNumber).padStart(3, '0')}
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              Pasien: {result.patientName}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Dokter: {result.doctorName}
            </p>
            <button
              onClick={() => {
                setResult(null)
                setFormData({ name: '', phone: '', doctorId: '' })
              }}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Ambil Antrian Baru
            </button>
          </div>
        )}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 text-center">
            Lihat Antrian Dokter
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.isArray(doctors) && doctors.map((doc) => (
              <a
                key={doc.id}
                href={`/doctor/${doc.id}`}
                className="block p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-500 hover:shadow-md transition-all text-center"
              >
                <div className="font-semibold text-gray-900 dark:text-white">
                  {doc.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {doc.specialty}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
