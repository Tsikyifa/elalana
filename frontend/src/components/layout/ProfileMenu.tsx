import { Moon, Sun } from '@phosphor-icons/react'
import { useTheme } from '../../theme/ThemeProvider'

export function ProfileMenu() {
  const { resolved, setPreference } = useTheme()
  const isDark = resolved === 'dark'

  return (
    <button
      type="button"
      className="app-header__theme-toggle"
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      onClick={() => setPreference(isDark ? 'light' : 'dark')}
    >
      {isDark ? <Sun size={18} weight="fill" aria-hidden="true" /> : <Moon size={18} weight="fill" aria-hidden="true" />}
    </button>
  )
}
