import { useState } from 'react';
import { education } from '../data/education';
import { profile } from '../data/profile';

/**
 * Portrait with a graceful fallback.
 * The real photo is used only when a portrait file exists in
 * public/images/ (detected at build time — see profile.ts) and loads successfully; otherwise an
 * initials monogram is rendered. No stock or generated faces.
 */
export function ProfilePortrait({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const photo = __PROFILE_PHOTO__;
  const showPhoto = photo !== null && !failed;

  return (
    <div className={`relative ${className}`}>
      {/* soft halo */}
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(140,180,255,0.18),transparent)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-line-strong bg-panel shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        {showPhoto ? (
          <img
            src={photo}
            alt={profile.profileImageAlt}
            width={640}
            height={800}
            className="h-full w-full object-cover object-[50%_25%]"
            fetchPriority="high"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="relative flex h-full w-full items-center justify-center"
            role="img"
            aria-label={`${profile.name} — monogram`}
          >
            <div className="bg-grid absolute inset-0 opacity-70 [mask-image:none]" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,rgba(140,180,255,0.16),transparent_70%)]"
              aria-hidden="true"
            />
            <span className="relative font-serif text-[7rem] leading-none italic tracking-tight text-fg/90 sm:text-[8.5rem]">
              {profile.initials}
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-white/5 ring-inset"
          aria-hidden="true"
        />
      </div>

      {/* caption chip */}
      <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line-strong bg-ink/90 px-4 py-2 text-xs whitespace-nowrap text-fg-muted backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok/60 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
        </span>
        {profile.location} · Class of {education.expectedGraduation}
      </div>
    </div>
  );
}
