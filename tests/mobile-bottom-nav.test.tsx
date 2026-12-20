// tests/mobile-bottom-nav.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  usePathname: () => '/watchlist',
}))

import { MobileBottomNav } from '@/components/mobile-bottom-nav'

describe('MobileBottomNav', () => {
  it('renders all five navigation tabs', () => {
    render(<MobileBottomNav />)
    expect(screen.getByText('List')).toBeInTheDocument()
    expect(screen.getByText('Watched')).toBeInTheDocument()
    expect(screen.getByText('Add')).toBeInTheDocument()
    expect(screen.getByText('Tonight')).toBeInTheDocument()
    expect(screen.getByText('Match')).toBeInTheDocument()
  })

  it('links to the correct routes', () => {
    render(<MobileBottomNav />)
    expect(screen.getByRole('link', { name: /list/i })).toHaveAttribute('href', '/watchlist')
    expect(screen.getByRole('link', { name: /watched/i })).toHaveAttribute('href', '/watched')
    expect(screen.getByRole('link', { name: /add/i })).toHaveAttribute('href', '/add')
    expect(screen.getByRole('link', { name: /tonight/i })).toHaveAttribute('href', '/tonight')
    expect(screen.getByRole('link', { name: /match/i })).toHaveAttribute('href', '/match-night')
  })

  it('does not include Settings in the bottom nav tabs', () => {
    render(<MobileBottomNav />)
    expect(screen.queryByText('Settings')).not.toBeInTheDocument()
  })

  it('marks only the current tab', () => {
    render(<MobileBottomNav />)
    expect(screen.getByRole('link', { name: /list/i })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: /watched/i })).not.toHaveAttribute('aria-current')
  })

  it('hides tab icons from screen readers', () => {
    render(<MobileBottomNav />)
    const links = screen.getAllByRole('link')
    links.forEach((link) => {
      const iconSpan = link.querySelector('span[aria-hidden="true"]')
      expect(iconSpan).not.toBeNull()
    })
  })
})
