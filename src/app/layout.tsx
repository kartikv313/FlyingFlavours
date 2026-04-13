import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Flying Flavours — Authentic Indian Cuisine',
  description: 'Experience the taste that soars. Authentic Indian flavours served with love. Explore our menu of premium Indian dishes crafted with traditional spices and modern culinary artistry.',
  keywords: 'Indian restaurant, Flying Flavours, authentic Indian food, thali, chole chawal, rajma, matar paneer',
  openGraph: {
    title: 'Flying Flavours — Authentic Indian Cuisine',
    description: 'Experience the taste that soars. Authentic Indian flavours served with love.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
