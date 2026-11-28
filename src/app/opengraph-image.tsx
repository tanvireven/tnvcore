import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'TNVCore — AI Workflow Automation, Healthcare Web Suite & KPI Dashboards';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#080B1A',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(34, 211, 238, 0.28), transparent 45%)',
          padding: '64px',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)',
              fontSize: '24px',
              fontWeight: 800,
              color: '#080B1A',
            }}
          >
            T
          </div>
          <span
            style={{
              fontSize: '34px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            TNVCore
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '54px',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              maxWidth: '980px',
            }}
          >
            AI Workflow Automation, Healthcare Web Suite &amp; KPI Dashboards
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#CBD5E1',
              maxWidth: '920px',
            }}
          >
            24/7 Bangla &amp; English AI Agents · Auto WhatsApp PDF Lab Reports · Real-Time B2B Financial Analytics
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#22D3EE',
          }}
        >
          <span>www.tnvcore.com</span>
          <span style={{ color: '#94A3B8' }}>
            RBAC · AES-256 · Hybrid Local + Cloud AI
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}