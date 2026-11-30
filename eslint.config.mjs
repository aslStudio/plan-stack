import js from '@eslint/js'
import prettierConfig from 'eslint-config-prettier'
import prettierPlugin from 'eslint-plugin-prettier'
import reactPlugin from 'eslint-plugin-react'
import tseslint from 'typescript-eslint'

const requireReactImport = {
    meta: {
        type: 'problem',
        messages: {
            missing: 'Import React before using JSX or the React namespace.'
        }
    },
    create(context) {
        let hasReactImport = false
        let needsReact = false

        return {
            ImportDeclaration(node) {
                if (
                    node.source.value === 'react' &&
                    node.specifiers.some(
                        (specifier) =>
                            specifier.type === 'ImportDefaultSpecifier' &&
                            specifier.local.name === 'React'
                    )
                ) {
                    hasReactImport = true
                }
            },
            JSXElement() {
                needsReact = true
            },
            JSXFragment() {
                needsReact = true
            },
            TSQualifiedName(node) {
                if (node.left.type === 'Identifier' && node.left.name === 'React') {
                    needsReact = true
                }
            },
            'Program:exit'(node) {
                if (needsReact && !hasReactImport) {
                    context.report({ node, messageId: 'missing' })
                }
            }
        }
    }
}

const requireReactFc = {
    meta: {
        type: 'problem',
        messages: {
            missing: 'Declare React components as const Component: React.FC<Props> = () => {}.'
        }
    },
    create(context) {
        return {
            VariableDeclarator(node) {
                if (
                    node.id.type !== 'Identifier' ||
                    !/^[A-Z]/.test(node.id.name) ||
                    node.init?.type !== 'ArrowFunctionExpression'
                ) {
                    return
                }

                const annotation = node.id.typeAnnotation?.typeAnnotation
                const name = annotation?.type === 'TSTypeReference' ? annotation.typeName : null

                if (
                    name?.type !== 'TSQualifiedName' ||
                    name.left.type !== 'Identifier' ||
                    name.left.name !== 'React' ||
                    name.right.name !== 'FC'
                ) {
                    context.report({ node, messageId: 'missing' })
                }
            }
        }
    }
}

export default tseslint.config(
    { ignores: ['node_modules/**', 'out/**', 'storybook-static/**', '.idea/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{ts,tsx}'],
        plugins: {
            prettier: prettierPlugin,
            react: reactPlugin,
            local: {
                rules: {
                    'require-react-import': requireReactImport,
                    'require-react-fc': requireReactFc
                }
            }
        },
        settings: { react: { version: 'detect' } },
        rules: {
            'prettier/prettier': 'error',
            'react/function-component-definition': [
                'error',
                { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' }
            ],
            'local/require-react-import': 'error',
            'local/require-react-fc': 'error'
        }
    },
    prettierConfig
)
