import React from 'react'
import { Provider } from '@/components/ui/provider'
import { Container } from '@chakra-ui/react'

export const metadata = {
  title: 'PTNK Newspaper',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <Container as="main" maxW="breakpoint-lg" mx="auto">
            {children}
          </Container>
        </Provider>
      </body>
    </html>
  )
}
