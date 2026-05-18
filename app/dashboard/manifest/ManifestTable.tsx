'use client';

import Link from 'next/link';
import Search from '@/app/ui/search';
import Pagination from '@/app/ui/invoices/pagination';

type Shipment = {
  awb: string;
  pengirim: string;
  penerima: string;
  rute: string;
  layanan: string;
  status: string;
};

type ManifestTableProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onOpenForm: () => void;
  shipments: Shipment[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Selesai: 'bg-green-100 text-green-700',
    Expired: 'bg-red-100 text-red-700',
    Proses: 'bg-blue-100 text-blue-700',
  };

  return (
    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${map[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}

export default function ManifestTable({
  search,
  onSearchChange,
  onOpenForm,
  shipments,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: ManifestTableProps) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(totalItems, currentPage * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <Search value={search} onChange={onSearchChange} placeholder="Cari AWB, pengirim, penerima, rute..." />
        <button
          type="button"
          onClick={onOpenForm}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          + Tambah Shipment
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-4 py-4 text-sm text-gray-500">
          Menampilkan <span className="font-semibold text-gray-900">{start}</span> sampai <span className="font-semibold text-gray-900">{end}</span> dari <span className="font-semibold text-gray-900">{totalItems}</span> shipment.
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-900 text-white text-xs uppercase">
                <th className="px-5 py-3 text-left font-semibold">No AWB</th>
                <th className="px-5 py-3 text-left font-semibold">Pengirim</th>
                <th className="px-5 py-3 text-left font-semibold">Penerima</th>
                <th className="px-5 py-3 text-left font-semibold">Rute</th>
                <th className="px-5 py-3 text-left font-semibold">Layanan</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
                <th className="px-5 py-3 text-left font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {shipments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    Tidak ada data shipment
                  </td>
                </tr>
              ) : (
                shipments.map((s, index) => (
                  <tr key={s.awb + index} className="border-t border-gray-50 hover:bg-blue-50/40 transition-colors">
                    <td className="px-5 py-3 font-semibold text-blue-600 text-xs font-mono">{s.awb}</td>
                    <td className="px-5 py-3 text-gray-700">{s.pengirim}</td>
                    <td className="px-5 py-3 text-gray-700">{s.penerima}</td>
                    <td className="px-5 py-3 text-gray-600 text-xs">{s.rute}</td>
                    <td className="px-5 py-3 text-gray-600 text-xs">{s.layanan}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-5 py-3">
                      <button className="rounded-lg bg-blue-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-blue-800">
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="border-t border-gray-100 bg-gray-50 px-4 py-4 sm:flex sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600">
              Halaman <span className="font-semibold text-gray-900">{currentPage}</span> dari <span className="font-semibold text-gray-900">{totalPages}</span>
            </p>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
          </div>
        )}
      </div>
    </div>
  );
}
