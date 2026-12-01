import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Wrench, X } from 'lucide-react';
import { GREEN_PRODUCTS, type GreenProduct } from '../data/campaignData';
import { formatRupiah, validateConsultationForm } from '../utils/energyCalculator';
import { ProductIllustration } from './Illustrations';

interface SavedInquiry {
  productId: string;
  productName: string;
  quantity: number;
  fullName: string;
}

export function ProductCatalogSection() {
  const [selectedProduct, setSelectedProduct] = useState<GreenProduct | null>(null);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    contact?: string;
    quantity?: string;
  }>({});
  const [submittedInquiries, setSubmittedInquiries] = useState<SavedInquiry[]>([]);
  const [justSubmitted, setJustSubmitted] = useState<SavedInquiry | null>(null);

  const openModal = (product: GreenProduct) => {
    setSelectedProduct(product);
    setFormErrors({});
    setJustSubmitted(null);
    setQuantity(1);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setFormErrors({});
    setJustSubmitted(null);
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const handleInquirySubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedProduct) return;

    const validation = validateConsultationForm({
      fullName,
      contact,
      quantity,
    });

    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    const inquiry: SavedInquiry = {
      productId: selectedProduct.id,
      productName: selectedProduct.shortName,
      quantity,
      fullName: fullName.trim(),
    };

    setSubmittedInquiries((prev) => [inquiry, ...prev]);
    setJustSubmitted(inquiry);
    setFormErrors({});
    setFullName('');
    setContact('');
    setQuantity(1);
  };

  return (
    <section
      id="produk"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">Katalog Teknologi Hijau</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Perangkat Hemat Energi Pilihan Rumah Tangga
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Mulai modernisasi efisiensi listrik dari perangkat terjangkau yang cepat balik modal.
              Klik setiap produk untuk panduan pemasangan dan simulasi konsultasi.
            </p>
          </div>

          {submittedInquiries.length > 0 && (
            <p
              data-testid="inquiry-counter"
              className="font-mono text-xs font-semibold tabular-nums text-[#065F46]"
            >
              Permintaan konsultasi tersimpan: {submittedInquiries.length}
            </p>
          )}
        </div>

        {/* 4-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GREEN_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F7F5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#065F46]/40"
            >
              <div>
                <div className="overflow-hidden border-b border-slate-200/70 bg-white">
                  <ProductIllustration
                    visualKey={product.visualKey}
                    className="h-44 w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#047857]">{product.efficiencyGrade}</span>
                    <span className="text-slate-500">{product.category}</span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-slate-600">{product.powerSpec}</p>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{product.summary}</p>
                </div>
              </div>

              <div className="border-t border-slate-200/80 bg-white p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500">Estimasi Harga</p>
                    <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                      {formatRupiah(product.priceRp)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Hemat / Bulan</p>
                    <p className="font-mono text-sm font-bold tabular-nums text-amber-700">
                      ~{formatRupiah(product.monthlySavingsRp)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(product)}
                  aria-label={`Lihat Detail ${product.shortName}`}
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#065F46] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
                >
                  <span>Lihat Detail</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Product Detail & Consultation Simulation Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  {selectedProduct.efficiencyGrade} · {selectedProduct.category}
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup detail produk"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* Top Visual + Key Pricing Strip */}
              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-12">
                <div className="flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] sm:col-span-5">
                  <ProductIllustration visualKey={selectedProduct.visualKey} className="h-full min-h-[176px] w-full" />
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F4F7F5] p-4 sm:col-span-7">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-slate-500">Harga Referensi</p>
                      <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-slate-900">
                        {formatRupiah(selectedProduct.priceRp)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Estimasi Hemat</p>
                      <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#047857]">
                        {formatRupiah(selectedProduct.monthlySavingsRp)}/bln
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">Spesifikasi: </span>
                      <span className="font-mono">{selectedProduct.powerSpec}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Estimasi Balik Modal: </span>
                      <span className="font-mono">~{selectedProduct.paybackMonths} bulan</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-[#065F46]">
                      <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{selectedProduct.warranty}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Features & Installation Guide */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Fitur Lengkap</h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProduct.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Wrench className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    <span>Cara Pemasangan</span>
                  </h4>
                  <ol className="mt-3 space-y-2.5">
                    {selectedProduct.installationSteps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="font-mono text-xs font-bold text-[#065F46]">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Interactive Consultation / Pre-Order Simulation Form */}
              <div className="rounded-xl border border-slate-200 bg-[#F4F7F5] p-5">
                <h4 className="text-sm font-bold text-slate-900">
                  Simulasi Pesan &amp; Konsultasi Pemasangan
                </h4>
                <p className="mt-1 text-xs text-slate-600">
                  Isi formulir singkat ini untuk menghitung estimasi total unit dan mencatat jadwal
                  konsultasi gratis tim Hemat Energy dan Green Tech Alil.
                </p>

                {justSubmitted ? (
                  <div
                    role="status"
                    data-testid="modal-inquiry-success"
                    className="mt-4 rounded-lg border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-[#065F46]"
                  >
                    <p className="font-bold">Permintaan Konsultasi Tercatat</p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                      Terima kasih, <strong>{justSubmitted.fullName}</strong>. Simulasi{' '}
                      <strong>
                        {justSubmitted.quantity} unit {justSubmitted.productName}
                      </strong>{' '}
                      senilai{' '}
                      <span className="font-mono font-semibold">
                        {formatRupiah(selectedProduct.priceRp * justSubmitted.quantity)}
                      </span>{' '}
                      telah masuk antrean konsultasi kami.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="mt-4 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-slate-800"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Contoh: Rina Wijaya"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20"
                        />
                        {formErrors.fullName && (
                          <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-contact"
                          className="block text-xs font-semibold text-slate-800"
                        >
                          WhatsApp atau Email
                        </label>
                        <input
                          id="inquiry-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="08123456789 / email@anda.id"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20"
                        />
                        {formErrors.contact && (
                          <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {formErrors.contact}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div className="w-full sm:w-36">
                        <label
                          htmlFor="inquiry-qty"
                          className="block text-xs font-semibold text-slate-800"
                        >
                          Jumlah Unit
                        </label>
                        <input
                          id="inquiry-qty"
                          type="number"
                          min={1}
                          max={50}
                          value={quantity}
                          onChange={(e) => setQuantity(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-900 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/20"
                        />
                        {formErrors.quantity && (
                          <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {formErrors.quantity}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-xs text-slate-500">Estimasi Total</p>
                          <p className="font-mono text-base font-bold tabular-nums text-[#065F46]">
                            {formatRupiah(selectedProduct.priceRp * Math.max(1, quantity || 1))}
                          </p>
                        </div>

                        <button
                          type="submit"
                          className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:w-auto"
                        >
                          Kirim Simulasi Konsultasi
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
