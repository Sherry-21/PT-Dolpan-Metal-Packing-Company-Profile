'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Check, Loader2, Mail, Send } from 'lucide-react';
import { sendContactEmail } from '@/api/contact';

interface ConsultationModalProps {
  children?: React.ReactNode;
  triggerClassName?: string;
}

export default function ConsultationModal({
  children,
  triggerClassName,
}: ConsultationModalProps) {
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedbackMessage('Harap lengkapi semua kolom yang wajib diisi.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setFeedbackMessage('');

    try {
      const data = await sendContactEmail({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      if (!data.success) {
        throw new Error(data.error || 'Terjadi kesalahan saat mengirim pesan.');
      }

      setStatus('success');
      setFeedbackMessage(
        data.simulated
          ? 'Pesan Anda berhasil dicatat! Tim Dolpan siap melayani Anda.'
          : 'Pesan Anda telah berhasil dikirim ke marketing.ptdolpan@gmail.com!'
      );

      if (data.mailtoUrl) {
        setFallbackMailto(data.mailtoUrl);
      }
    } catch (err: any) {
      setStatus('error');
      setFeedbackMessage(
        err.message || 'Gagal mengirim email. Silakan coba lagi atau hubungi via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setFeedbackMessage('');
    setFallbackMailto(null);
  };

  // URL WhatsApp dinamis: mengisi nama & pesan secara otomatis jika sudah diisi di form
  const fullName = [firstName, lastName].filter(Boolean).join(' ');
  const waBase = 'https://wa.me/6285219990809';
  const waText = fullName || message
    ? `Halo PT Dolpan, saya ${fullName || 'Customer'}.\n\n${message || 'Saya ingin konsultasi gratis terkait produk kemasan kaleng.'}`
    : 'Halo PT Dolpan, saya ingin konsultasi gratis terkait produk kemasan kaleng.';
  const waUrl = `${waBase}?text=${encodeURIComponent(waText)}`;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen && status === 'success') {
          resetForm();
        }
      }}
    >
      <DialogTrigger asChild>
        {children ? (
          children
        ) : (
          <button
            type="button"
            className={
              triggerClassName ||
              'rounded-2xl bg-yellow-600 px-5 py-2 text-[0.95rem] font-medium text-white transition hover:bg-yellow-700 cursor-pointer'
            }
          >
            Konsultasi Gratis
          </button>
        )}
      </DialogTrigger>

      {/* 
        no-scrollbar: scrollbar disembunyikan namun isi konten tetap bisa di-scroll dengan lancar
      */}
      <DialogContent className="no-scrollbar max-h-[86vh] w-[92vw] sm:max-w-[620px] md:max-w-[660px] overflow-y-auto rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:p-9 md:p-10">
        {/* Header Bahasa Indonesia dengan accessibility Radix UI */}
        <DialogHeader className="mb-6 text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 sm:text-sm">
            Hubungi Kami
          </span>
          <DialogTitle className="mt-1.5 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Mari Berdiskusi, Hubungi Kami
          </DialogTitle>
          <DialogDescription className="mt-2 text-xs leading-relaxed text-gray-500 sm:text-sm">
            Punya pertanyaan atau kebutuhan kaleng kemasan? Tim kami siap
            membantu. Kirimkan pesan Anda dan kami akan merespons dalam 24 jam.
          </DialogDescription>
        </DialogHeader>

        {status === 'success' ? (
          <div className="my-4 rounded-2xl border border-emerald-100 bg-emerald-50/80 p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check className="h-6 w-6 stroke-[3]" />
            </div>
            <h3 className="text-lg font-bold text-emerald-900">
              Pesan Terkirim!
            </h3>
            <p className="mt-1 text-sm text-emerald-700">
              {feedbackMessage}
            </p>

            {fallbackMailto && (
              <div className="mt-4">
                <a
                  href={fallbackMailto}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-medium text-emerald-800 shadow-xs border border-emerald-200 hover:bg-emerald-100 transition"
                >
                  <Mail className="h-4 w-4" /> Buka di Aplikasi Email
                </a>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={resetForm}
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 cursor-pointer"
              >
                Kirim Pesan Lainnya
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input Nama Depan & Belakang */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm"
                >
                  Nama Depan
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Nama depan"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm"
                >
                  Nama Belakang
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Nama belakang"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Input Alamat Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm"
              >
                Alamat Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="contoh: nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Input Pesan */}
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm"
              >
                Pesan
              </label>
              <textarea
                id="message"
                rows={3}
                placeholder="Tuliskan pesan atau kebutuhan kaleng Anda di sini..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 resize-none"
              />
            </div>

            {status === 'error' && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                {feedbackMessage}
              </div>
            )}

            {/* Tombol Kirim Pesan */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Kirim Pesan
                </>
              )}
            </button>
          </form>
        )}

        {/* Separator WhatsApp */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="w-full border-t border-gray-200"></div>
          <span className="absolute bg-white px-4 text-xs font-medium uppercase tracking-wider text-gray-400">
            atau hubungi via WhatsApp
          </span>
        </div>

        {/* Tombol WhatsApp */}
        <div className="py-1">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#20ba59] hover:shadow-lg active:scale-[0.99] cursor-pointer"
          >
            <svg
              className="h-5 w-5 shrink-0 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span>Chat via WhatsApp (+62 852-1999-0809)</span>
          </a>
        </div>

        {/* Info footer */}
        <p className="mt-3 text-center text-[11px] text-gray-400">
          Email otomatis ditujukan ke{' '}
          <span className="font-medium text-gray-600">
            marketing.ptdolpan@gmail.com
          </span>
        </p>
      </DialogContent>
    </Dialog>
  );
}
