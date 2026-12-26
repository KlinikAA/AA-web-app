import Link from "next/link";
import { allMembers } from "@/lib/data";
import MemberAvatar from "@/components/ui/MemberAvatar";

export default function TeamPreview() {
  const featuredMembers = allMembers.slice(0, 6);

  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="heading-2 mb-3">Tim Peneliti</h2>
            <p className="text-ink-muted text-base leading-relaxed">
              Dosen dan peneliti yang mengampu kajian analisis, aljabar,
              pembelajaran matematika, serta pemodelan terapan.
            </p>
          </div>
          <Link
            href="/tim"
            className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4 shrink-0"
          >
            Semua anggota ({allMembers.length})
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
          {featuredMembers.map((member) => (
            <Link
              key={member.slug}
              href={`/tim/${member.slug}`}
              className="p-6 border-r border-b border-line bg-surface hover:bg-subtle/60 transition-colors flex items-start gap-4 group"
            >
              <MemberAvatar member={member} size="sm" />
              <div className="min-w-0">
                <h3 className="font-serif font-semibold text-ink text-base group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-crimson dark:text-ice mt-0.5">
                  {member.role}
                </p>
                <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                  {member.specialization}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
