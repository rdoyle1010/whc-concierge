'use client'

import { useState } from 'react'

// A logo that survives its own file going missing.
//
// Every card on this site that shows somebody else's logo already has a
// fallback for the case where no logo was uploaded - a monogram, usually,
// which looks deliberate. None of them had a fallback for the case that
// actually happens: a logo_url that is set, points at storage, and 404s.
//
// That is not hypothetical. Spa Well's logo row on /consultancy pointed at a
// file that is no longer in the bucket, so a paying listing in a public
// directory rendered the browser's broken-image icon next to its own name.
// The monogram was sitting right there in the same component and could not
// run, because the only thing it was guarded by was "is logo_url empty".
//
// An uploaded file can disappear for reasons nobody will catch in review: an
// unused-picture sweep that reads the wrong table, a bucket renamed, a
// restore that misses a folder. The URL in the database is still there and
// still looks fine. So the fallback has to be on the load failing, not on the
// field being empty.

export default function LogoMark({
  src,
  monogram,
  alt = '',
  className = 'h-full w-full object-contain',
  monogramClassName = 'font-serif text-[20px] text-ink',
}: {
  src?: string | null
  monogram: string
  alt?: string
  className?: string
  monogramClassName?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return <span className={monogramClassName}>{monogram}</span>
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
