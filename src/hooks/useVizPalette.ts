import { VIZ } from '@/constants/chartColors'
import { useThemeStore } from '@/store/themeStore'

export function useVizPalette() {
  const theme = useThemeStore((s) => s.theme)
  return VIZ[theme]
}
