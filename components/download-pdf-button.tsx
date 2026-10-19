'use client';

import { useState } from 'react';
import { Download, FileDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface DownloadPdfButtonProps {
  productName: string;
  pdfUrl?: string;
  variant?: 'hero' | 'compact' | 'outline';
  className?: string;
}

export default function DownloadPdfButton({
  productName,
  pdfUrl,
  variant = 'hero',
  className = '',
}: DownloadPdfButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);

    try {
      // Periksa apakah link PDF sudah tersedia di metadata constant
      if (!pdfUrl || pdfUrl.trim() === '') {
        // Tampilkan toast notification error
        toast.error('Brosur PDF Belum Tersedia', {
          description: `Katalog PDF resmi untuk "${productName}" sedang dipersiapkan. Silakan hubungi admin kami untuk informasi spesifikasi lengkap.`,
          duration: 4000,
          action: {
            label: 'Hubungi WA',
            onClick: () => {
              window.open(
                `https://wa.me/6285219990809?text=${encodeURIComponent(
                  `Halo PT Dolpan, saya ingin menanyakan katalog PDF untuk produk ${productName}.`
                )}`,
                '_blank'
              );
            },
          },
        });
        return;
      }

      // Jika link PDF ada, tampilkan notifikasi sukses
      toast.success('Mengunduh Brosur PDF', {
        description: `Memulai pengunduhan katalog untuk ${productName}...`,
        duration: 4000,
      });

      // Buka dan download file PDF
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const cleanFileName = `${productName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-katalog.pdf`;
      link.download = cleanFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err: any) {
      toast.error('Gagal Mengunduh File', {
        description:
          err?.message || 'Terjadi kesalahan sistem saat memproses unduhan.',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleDownload}
        disabled={isDownloading}
        aria-label={`Unduh Brosur PDF ${productName}`}
        title={`Unduh Brosur PDF ${productName}`}
        className={`group flex items-center gap-1.5 rounded-xl border border-gray-200/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-md backdrop-blur-xs transition hover:border-yellow-500 hover:bg-yellow-50/80 hover:text-yellow-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${className}`}
      >
        {isDownloading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-yellow-600" />
        ) : (
          <FileDown className="h-3.5 w-3.5 text-yellow-600 transition group-hover:scale-110" />
        )}
        <span>Unduh PDF</span>
      </button>
    );
  }

  // Variant default / hero (untuk ditaruh di pojok kanan atas hero halaman produk)
  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleDownload}
        disabled={isDownloading}
        className="group inline-flex items-center gap-2 rounded-xl border border-yellow-500/40 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-400 shadow-sm backdrop-blur-sm transition hover:border-yellow-400 hover:bg-yellow-500 hover:text-slate-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {isDownloading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4 transition group-hover:-translate-y-0.5" />
        )}
        <span>Unduh PDF</span>
      </button>
    </div>
  );
}
