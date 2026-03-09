import Link from "next/link";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { leadership, researchers } from "@/lib/data";

export default function TeamPreview() {
  const teamMembers = [...leadership, ...researchers].slice(0, 4);

  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-its-blue font-semibold text-sm uppercase tracking-wider">
            Tim Kami
          </span>
          <h2 className="heading-2 mt-4 mb-6">
            Kenali <span className="text-its-blue">Tim Peneliti</span> Kami
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Tim profesional dengan latar belakang akademik yang kuat dan
            berdedikasi tinggi dalam pengembangan ilmu matematika.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="card group text-center">
              <div className="relative overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-its-blue to-its-lightblue flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/30">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 bg-its-blue/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-its-blue hover:bg-its-gold hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <a
                    href={member.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-its-blue hover:bg-its-gold hover:text-white transition-colors"
                    aria-label="Google Scholar"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-its-blue font-medium text-sm mb-2">
                  {member.role}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {member.specialization}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/tim" className="btn-secondary inline-flex items-center">
            Lihat Semua Tim
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
