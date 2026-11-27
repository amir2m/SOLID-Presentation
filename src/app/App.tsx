import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { ExploreMode } from '../components/layout/ExploreMode'
import { PresentationMode } from '../components/presentation/PresentationMode'
import { PresenterView } from '../components/presentation/PresenterView'
import { usePrefs } from '../hooks/usePrefs'
import { useRoute } from '../hooks/useRoute'

export function App() {
  const route = useRoute()
  const prefs = usePrefs()

  // CSS side of the motion preference (see globals.css)
  useEffect(() => {
    document.documentElement.dataset.motion = prefs.motion
  }, [prefs.motion])

  const reducedMotion = prefs.motion === 'system' ? 'user' : prefs.motion === 'reduce' ? 'always' : 'never'

  return (
    <MotionConfig reducedMotion={reducedMotion}>
      {route.mode === 'explore' && <ExploreMode chapterId={route.chapterId} sectionId={route.sectionId} />}
      {route.mode === 'present' && <PresentationMode routeSlide={route.slide} />}
      {route.mode === 'presenter' && <PresenterView routeSlide={route.slide} />}
    </MotionConfig>
  )
}
