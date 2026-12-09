import {Box, Button} from '@sanity/ui'
import {ReactNode, Suspense, useCallback, useState} from 'react'
import {DiffProps, ObjectDiff} from 'sanity'

import usePluginTranslation from '../../hooks/usePluginTranslation'
import {IconManagerType} from '../../types/IconManagerType'
import {ChangeList} from '../LazyStudioInternals'

export default function IconDiffChangeList(
  props: DiffProps<ObjectDiff<IconManagerType>>,
): ReactNode {
  const {t} = usePluginTranslation()
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const onClickDetailsHandler = useCallback(() => {
    setIsDetailsOpen((state) => !state)
  }, [setIsDetailsOpen])

  if (!props.diff.isChanged || (!props.diff.fromValue?.icon && !props.diff.toValue?.icon))
    return null

  return (
    <>
      <Button
        mode='ghost'
        tone='primary'
        text={t(`diff.changes.${isDetailsOpen ? 'hide' : 'show'}.details.cta`)}
        onClick={onClickDetailsHandler}
        style={{cursor: 'pointer'}}
      />
      {isDetailsOpen && (
        <Box marginTop={5}>
          <Suspense fallback={null}>
            <ChangeList diff={props.diff} schemaType={props.schemaType} />
          </Suspense>
        </Box>
      )}
    </>
  )
}
