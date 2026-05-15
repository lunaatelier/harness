import { useState, type ReactNode } from 'react'

const PROJECT_NAME = '[프로젝트명]'

const COLOR_TOKENS = [
  { label: 'Brand Primary', var: '--color-brand-primary' },
  { label: 'BG Primary', var: '--color-bg-primary' },
  { label: 'BG Secondary', var: '--color-bg-secondary' },
  { label: 'Text Primary', var: '--color-text-primary' },
  { label: 'Text Secondary', var: '--color-text-secondary' },
  { label: 'Border Default', var: '--color-border-default' },
  { label: 'Success', var: '--color-status-success' },
  { label: 'Error', var: '--color-status-error' },
]

const FONT_SIZES = [
  { label: '4xl', var: '--font-size-4xl', weight: '--font-weight-bold', sample: '대형 히어로 타이틀' },
  { label: '3xl', var: '--font-size-3xl', weight: '--font-weight-bold', sample: '페이지 대제목' },
  { label: '2xl', var: '--font-size-2xl', weight: '--font-weight-semibold', sample: '섹션 제목' },
  { label: 'xl', var: '--font-size-xl', weight: '--font-weight-semibold', sample: '카드 제목' },
  { label: 'lg', var: '--font-size-lg', weight: '--font-weight-medium', sample: '강조 텍스트' },
  { label: 'md', var: '--font-size-md', weight: '--font-weight-regular', sample: '기본 본문 텍스트' },
  { label: 'sm', var: '--font-size-sm', weight: '--font-weight-regular', sample: '보조 설명 텍스트' },
  { label: 'xs', var: '--font-size-xs', weight: '--font-weight-regular', sample: '캡션, 레이블' },
]

const SPACING_TOKENS = [
  { label: 'xs', var: '--spacing-xs' },
  { label: 'sm', var: '--spacing-sm' },
  { label: 'md', var: '--spacing-md' },
  { label: 'lg', var: '--spacing-lg' },
  { label: 'xl', var: '--spacing-xl' },
  { label: '2xl', var: '--spacing-2xl' },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: '48px' }}>
      <h2 style={{
        fontSize: 'var(--font-size-xs)',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: '20px',
        paddingBottom: '12px',
        borderBottom: '1px solid var(--color-border-default)',
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

export function Showcase() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      fontFamily: 'var(--font-family-base)',
    }}>
      {/* 헤더 */}
      <header style={{
        padding: '32px 48px 24px',
        borderBottom: '1px solid var(--color-border-default)',
        marginBottom: '48px',
      }}>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
          Design System
        </p>
        <h1 style={{
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-text-primary)',
        }}>
          {PROJECT_NAME}
        </h1>
      </header>

      <main style={{ padding: '0 48px 80px' }}>

        {/* Colors */}
        <Section title="Colors">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
            {COLOR_TOKENS.map((token) => (
              <div key={token.var} style={{ width: '100px' }}>
                <div style={{
                  height: '72px',
                  backgroundColor: `var(${token.var})`,
                  borderRadius: '8px',
                  border: '1px solid var(--color-border-default)',
                  marginBottom: '8px',
                }} />
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: '2px' }}>
                  {token.label}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontFamily: 'monospace' }}>
                  {token.var}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Typography */}
        <Section title="Typography">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {FONT_SIZES.map((token) => (
              <div key={token.var} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid var(--color-border-default)',
              }}>
                <div style={{ width: '28px', fontSize: '11px', color: 'var(--color-text-secondary)', flexShrink: 0 }}>
                  {token.label}
                </div>
                <div style={{
                  fontSize: `var(${token.var})`,
                  fontWeight: `var(${token.weight})`,
                  color: 'var(--color-text-primary)',
                  flex: 1,
                  lineHeight: 1.2,
                }}>
                  {token.sample}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontFamily: 'monospace', flexShrink: 0 }}>
                  {token.var}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Spacing */}
        <Section title="Spacing">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {SPACING_TOKENS.map((token) => (
              <div key={token.var} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                padding: '12px 16px',
                borderRadius: '8px',
                border: '1px solid var(--color-border-default)',
              }}>
                <div style={{ width: '28px', fontSize: '11px', color: 'var(--color-text-secondary)', flexShrink: 0 }}>
                  {token.label}
                </div>
                <div style={{
                  height: '16px',
                  width: `var(${token.var})`,
                  backgroundColor: 'var(--color-brand-primary)',
                  borderRadius: '3px',
                  opacity: 0.5,
                  minWidth: '4px',
                }} />
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontFamily: 'monospace' }}>
                  {token.var}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Components */}
        <Section title="Components">
          <div style={{
            padding: '40px',
            borderRadius: '8px',
            border: '1px dashed var(--color-border-default)',
            color: 'var(--color-text-secondary)',
            textAlign: 'center',
            fontSize: 'var(--font-size-sm)',
          }}>
            구현된 컴포넌트가 없습니다. Figma URL을 공유하면 바로 시작할 수 있어요.
          </div>
        </Section>

      </main>
    </div>
  )
}

export default Showcase
