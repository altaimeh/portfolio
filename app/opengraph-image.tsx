import { ImageResponse } from 'next/og'

export const alt = 'Al-Taimee Hassan, Full Stack Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Link-preview image: the hero ticket, drawn at build time. */
export default function OpengraphImage() {
  const notch = { position: 'absolute' as const, left: 796, width: 48, height: 48, borderRadius: 24, background: '#E3EBF2' }
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#E3EBF2', padding: 60, color: '#12203A' }}>
        <div style={{ position: 'relative', display: 'flex', width: 1080, background: '#F7BC45', borderRadius: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 820, padding: 56 }}>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 132, lineHeight: 1, letterSpacing: -5 }}>
              <span>Al-Taimee</span>
              <span>Hassan</span>
            </div>
            <span style={{ fontSize: 40 }}>Full stack engineer, Metro Detroit</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', borderLeft: '5px dashed #12203A', padding: 36, fontSize: 32 }}>taimee.dev</div>
          <div style={{ ...notch, top: -24 }} />
          <div style={{ ...notch, bottom: -24 }} />
        </div>
      </div>
    ),
    size,
  )
}
