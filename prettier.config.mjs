export default {
    tabWidth: 4,
    useTabs: false,
    singleQuote: true,
    semi: false,
    trailingComma: 'none',
    printWidth: 100,
    plugins: ['@trivago/prettier-plugin-sort-imports'],
    importOrder: [
        '<THIRD_PARTY_MODULES>',
        '^@/app(/.*)?$',
        '^@/processes(/.*)?$',
        '^@/pages(/.*)?$',
        '^@/widgets(/.*)?$',
        '^@/features(/.*)?$',
        '^@/entities(/.*)?$',
        '^@/shared(/.*)?$',
        '^\\.\\./',
        '^\\./'
    ],
    importOrderSeparation: true,
    importOrderSortSpecifiers: true
}
