import {ReactNode, Suspense} from 'react'
import {ChangeIndicatorProps} from 'sanity'

import {StyledChangeIndicatorWrapper} from '../../style'
import {ChangeIndicator} from '../LazyStudioInternals'

export default function ChangeIndicatorWrapper(props: ChangeIndicatorProps): ReactNode {
  return (
    <StyledChangeIndicatorWrapper>
      <Suspense fallback={null}>
        <ChangeIndicator
          path={props.path}
          isChanged={props.isChanged}
          hasFocus={props.hasFocus}
          withHoverEffect={props.withHoverEffect}
        />
      </Suspense>
    </StyledChangeIndicatorWrapper>
  )
}
