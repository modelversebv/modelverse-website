'use client'

import { useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'
import { getCookie, setCookie } from 'typescript-cookie'

import { cn } from '@/lib/utils'

type YouTubeEmbedProps = {
  videoId: string
  title?: string
  className?: string
  blog?: boolean
}

/** YouTube player that loads only after the visitor consents to functional cookies; otherwise shows a consent prompt. */
export function YouTubeEmbed({
  videoId,
  title,
  className,
  blog,
}: YouTubeEmbedProps) {
  const t = useTranslations('cookies.embed')
  const COOKIE_CONSENT = 'user-preferences'
  const CONSENT_UPDATE_EVENT = 'consentUpdate'

  const [hasConsent, setHasConsent] = useState(false)

  const readConsent = () => {
    const consentCookie = getCookie(COOKIE_CONSENT)
    if (!consentCookie) return false
    const userPreferences = JSON.parse(consentCookie)
    return userPreferences['functional-cookies']
  }

  const grantConsent = () => {
    const consentCookie = getCookie(COOKIE_CONSENT)
    if (!consentCookie) return false
    const userPreferences = JSON.parse(consentCookie)
    userPreferences['functional-cookies'] = true
    setCookie(COOKIE_CONSENT, JSON.stringify(userPreferences), { expires: 365 })
    window.dispatchEvent(new CustomEvent(CONSENT_UPDATE_EVENT))
  }

  useEffect(() => {
    const handleConsentUpdate = () => {
      const newConsent = readConsent()
      setHasConsent(newConsent)
    }
    handleConsentUpdate()
    window.addEventListener(CONSENT_UPDATE_EVENT, handleConsentUpdate)

    return () => {
      window.removeEventListener(CONSENT_UPDATE_EVENT, handleConsentUpdate)
    }
  }, [])

  return (
    <div
      className={cn(
        className,
        'not-prose relative aspect-video w-full overflow-hidden select-none',
        `${blog && 'mx-auto max-w-2xl rounded-lg'}`
      )}
    >
      {hasConsent ? (
        <iframe
          className="absolute top-0 left-0 h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title || 'YouTube video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          // YouTube refuses embeds without a referrer (Error 153); the site's own policy sends none
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      ) : (
        <div className="absolute top-0 left-0 flex h-full w-full flex-col items-center-safe justify-center-safe gap-2 border-b border-white/20 p-4 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            className="size-8 stroke-amber-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
            />
          </svg>
          <p className="text-center text-base md:text-lg lg:text-xl 2xl:text-2xl">
            {t('blocked', { service: 'YouTube' })}
          </p>
          <p className="text-center text-xs text-white/70 md:text-sm lg:text-base 2xl:text-lg">
            {t('consent_required', { service: 'YouTube' })}
          </p>
          <button
            className="cursor-pointer rounded-full bg-linear-to-r from-lime-500 to-teal-500 px-4 py-2 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-lime-500/50"
            onClick={grantConsent}
          >
            {t('accept')}
          </button>
        </div>
      )}
    </div>
  )
}

export default YouTubeEmbed
