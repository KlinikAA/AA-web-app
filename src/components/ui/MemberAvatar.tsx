import Image from "next/image";
import { getMemberInitials, type TeamMember } from "@/lib/data";

interface MemberAvatarProps {
  member: Pick<TeamMember, "name" | "image">;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-14 h-14 text-base",
  md: "w-16 h-16 text-lg",
  lg: "w-24 h-24 sm:w-28 sm:h-28 text-2xl",
};

const sizePixels = {
  sm: "56px",
  md: "64px",
  lg: "112px",
};

export default function MemberAvatar({
  member,
  size = "sm",
}: MemberAvatarProps) {
  if (member.image) {
    return (
      <div
        className={`relative ${sizeClasses[size]} rounded-md overflow-hidden border border-line bg-subtle shrink-0`}
      >
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes={sizePixels[size]}
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-md bg-indigo-brand text-white dark:bg-subtle dark:text-ice border border-line font-serif font-semibold flex items-center justify-center shrink-0`}
    >
      {getMemberInitials(member.name)}
    </div>
  );
}
