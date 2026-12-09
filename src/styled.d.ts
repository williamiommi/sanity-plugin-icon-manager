import 'styled-components'

import type {ThemeColor} from '@sanity/ui'

declare module 'styled-components' {
  interface DefaultTheme {
    color: ThemeColor
    mediaIndex: number
  }
}
