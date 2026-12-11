export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-24 text-center">
      <div className="grid size-14 place-items-center rounded-full border-2 border-line-strong text-2xl font-extrabold text-ink-soft">
        404
      </div>
      <h1 className="mt-5 text-xl font-bold text-ink">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Tautan mungkin salah atau halaman telah dipindahkan.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex items-center rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
      >
        Kembali ke Beranda
      </a>
    </div>
  );
}
