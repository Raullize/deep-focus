'use client'

import { HelpCircle, Maximize2, Minimize2, Settings } from 'lucide-react'
import { LogoMark } from './Logo'
import IconButton from './IconButton'
import LanguageToggle from './LanguageToggle'

export default function TopBar({
  t,
  isFullscreen,
  onHelp,
  onToggleFullscreen,
  onOpenSettings,
}) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-hairline">
      <div className="flex items-center gap-2.5">
        <LogoMark className="h-6 w-6 text-accent" />
        <span className="text-[15px] font-semibold tracking-tight text-ink">DeepFocus</span>
      </div>

      <div className="flex items-center gap-1.5">
        <LanguageToggle />
        <span className="mx-1.5 hidden h-5 w-px bg-hairline sm:block" aria-hidden="true" />
        <IconButton label={t('helpTip')} onClick={onHelp} className="hidden sm:inline-flex">
          <HelpCircle size={18} strokeWidth={1.5} />
        </IconButton>
        <IconButton
          label={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
          onClick={onToggleFullscreen}
        >
          {isFullscreen
            ? <Minimize2 size={18} strokeWidth={1.5} />
            : <Maximize2 size={18} strokeWidth={1.5} />}
        </IconButton>
        <IconButton label={t('settings')} onClick={onOpenSettings}>
          <Settings size={18} strokeWidth={1.5} />
        </IconButton>
      </div>
    </header>
  )
}
