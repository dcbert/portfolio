import { profile } from '@/data/profile'
import { trackEvent } from '@/lib/analytics'

/** Public CV download link. Renders nothing when profile.cv.enabled is false. */
export default function CvLink({ className, children }) {
  const { cv } = profile
  if (!cv.enabled) return null
  return (
    <a
      href={cv.path}
      download={cv.downloadName}
      className={className}
      onClick={() => trackEvent(cv.eventPath, 'CV download')}
    >
      {children ?? cv.label}
    </a>
  )
}
