import Link from "next/link";

const partners = [
  { name: "Osaka University", region: "Jepang" },
  { name: "University of Tokyo", region: "Jepang" },
  { name: "Kyoto University", region: "Jepang" },
  { name: "Institut Teknologi Bandung", region: "Indonesia" },
  { name: "Universitas Gadjah Mada", region: "Indonesia" },
  { name: "BRIN", region: "Indonesia" },
  { name: "LPDP", region: "Indonesia" },
  { name: "Kemenristekdikti", region: "Indonesia" },
];

export default function Partners() {
  return (
    <section className="section-padding bg-canvas">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="heading-2">Mitra & Kolaborasi</h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Laboratorium AAP menjalin riset bersama, pertukaran peneliti, dan
              co-supervision dengan perguruan tinggi serta lembaga riset dalam
              dan luar negeri.
            </p>
            <div className="pt-2">
              <Link href="/kontak" className="btn-secondary inline-block">
                Ajukan Kolaborasi
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid sm:grid-cols-2 border-t border-l border-line bg-surface">
              {partners.map((partner) => (
                <li
                  key={partner.name}
                  className="px-5 py-4 border-r border-b border-line flex items-baseline justify-between gap-4"
                >
                  <span className="font-medium text-sm text-ink">
                    {partner.name}
                  </span>
                  <span className="text-xs text-ink-muted shrink-0">
                    {partner.region}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
