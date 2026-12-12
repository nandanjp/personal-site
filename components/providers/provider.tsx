'use client'

import { ThemeProvider, TooltipProvider } from '@kujoforall/paper-ui'
import TanStackQueryProvider from './client-provider'

export default function Provider({ children }: React.PropsWithChildren) {
    return (
        <ThemeProvider>
            <TooltipProvider>
                <TanStackQueryProvider>{children}</TanStackQueryProvider>
            </TooltipProvider>
        </ThemeProvider>
    )
}
