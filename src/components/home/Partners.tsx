const partners = [
  { name: "Osaka University", country: "Japan" },
  { name: "University of Tokyo", country: "Japan" },
  { name: "Kyoto University", country: "Japan" },
  { name: "Kemenristekdikti", country: "Indonesia" },
  { name: "LPDP", country: "Indonesia" },
  { name: "Institut Teknologi Bandung", country: "Indonesia" },
  { name: "Universitas Gadjah Mada", country: "Indonesia" },
  { name: "BRIN", country: "Indonesia" },
];

export default function Partners() {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block bg-its-gold/10 dark:bg-yellow-900/30 text-its-gold dark:text-yellow-400 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 tracking-wide uppercase">
            Mitra & Kolaborasi
          </span>
          <h2 className="heading-2 mb-3 sm:mb-4">Jaringan Kerjasama</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Lab AAP membangun kerjasama dengan berbagai universitas dan lembaga
            riset di Indonesia dan internasional.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 sm:p-6 text-center hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-its-blue/10 dark:bg-blue-900/30 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center">
                <span className="text-its-blue dark:text-blue-400 font-bold text-base sm:text-xl">
                  {partner.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-xs sm:text-sm mb-1">
                {partner.name}
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {partner.country}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
