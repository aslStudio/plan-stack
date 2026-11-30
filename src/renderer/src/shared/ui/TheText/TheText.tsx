import clsx from 'clsx'
import React, { createElement } from 'react'

import styles from './TheText.module.scss'
import type { TextWeight, TheTextProps } from './model'

const weights: Record<TextWeight, number> = {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700
}

export const TheText: React.FC<TheTextProps> = ({
    as = 'span',
    size = 'body',
    weight,
    color,
    nativeColor,
    align,
    numberOfLines,
    isCrossed = false,
    className,
    style,
    children,
    ...props
}) => {
    const lineClamp: React.CSSProperties =
        numberOfLines === 1
            ? { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
            : numberOfLines && numberOfLines > 1
              ? {
                    display: '-webkit-box',
                    overflow: 'hidden',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: numberOfLines
                }
              : {}

    return createElement(
        as,
        {
            ...props,
            className: clsx(
                styles.text,
                `text-${size}`,
                { [styles.crossed]: isCrossed },
                className
            ),
            style: {
                color: color ? `var(--${color})` : nativeColor,
                fontWeight: weight ? weights[weight] : undefined,
                textAlign: align,
                ...lineClamp,
                ...style
            }
        },
        children
    )
}
