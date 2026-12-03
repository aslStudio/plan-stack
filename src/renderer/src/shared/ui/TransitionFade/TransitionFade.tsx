import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import React from 'react'

type Props = React.PropsWithChildren<{
    animationKey: string
    className?: string
    duration?: number
    isFlex?: boolean
}>

export const TransitionFade: React.FC<Props> = ({
    animationKey,
    children,
    className,
    duration = 0.2,
    isFlex = true
}) => {
    const reducedMotion = useReducedMotion()

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={animationKey}
                className={className}
                style={isFlex ? { display: 'flex', flexDirection: 'column', flex: 1 } : undefined}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : duration }}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    )
}
