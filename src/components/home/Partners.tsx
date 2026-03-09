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
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-10">
          <span className="inline-block bg-its-gold/10 text-its-gold px-4 py-1.5 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
            Mitra & Kolaborasi
          </span>
          <h2 className="heading-2 mb-4">Jaringan Kerjasama</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Lab AAP membangun kerjasama dengan berbagai universitas dan lembaga
            riset di Indonesia dan internasional.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
            >
              <div className="w-16 h-16 bg-its-blue/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-its-blue font-bold text-xl">
                  {partner.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                {partner.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {partner.country}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
