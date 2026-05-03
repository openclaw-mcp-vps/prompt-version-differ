import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Version Differ — Git-style diff for AI prompt versions',
  description: 'Track AI prompt versions with git-style diffs. Side-by-side comparison of prompt changes and their output differences for AI and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ba679998-0318-45d3-a326-d504c147c843"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
