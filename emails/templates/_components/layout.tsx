import { Html, Head, Body, Container, Tailwind, Font, pixelBasedPreset } from '@react-email/components';
import * as React from "react";
import type { ReactNode } from "react";

type Props = { children: ReactNode };

export function Layout({ children }: Props) {
  return (
    <Html>
      <Head>
        <Font fontFamily="Poppins" fallbackFontFamily="sans-serif" webFont={{ url: 'https://fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJbecmNE.woff2', format: 'woff2' }} fontWeight={600} />
        <Font fontFamily="Raleway" fallbackFontFamily="sans-serif" webFont={{ url: 'https://fonts.gstatic.com/s/raleway/v37/1Ptug8zYS_SKggPNyCAIT5lu.woff2', format: 'woff2' }} fontWeight={400} />
        <style>
          {`
            @media (prefers-color-scheme: dark) {
              .email-body { background-color: #162c56 !important; }
              .email-container { background-color: #071226 !important; }
              .email-text { color: #e2e8f0 !important; }
              .email-muted { color: #94a3b8 !important; }
              .email-header { background-color: #1E4A98 !important; }
            }
          `}
        </style>
      </Head>
      <Body className="email-body bg-white font-raleway">
        <Tailwind
          config={{
            presets: [pixelBasedPreset],
            theme: {
              extend: {
                fontFamily: {
                  poppins: ['Poppins', 'sans-serif'],
                  raleway: ['Raleway', 'sans-serif'],
                },
                colors: {
                  brand: '#1E4A98',
                  'brand-dark': '#162c56',
                  accent: '#08a8e8',
                },
              },
            },
          }}
        >
          <Container className="email-container max-w-[600px] mx-auto bg-white rounded-lg overflow-hidden shadow-sm">
            {children}
          </Container>
          <div className="text-center mt-4">
            <span className="email-muted text-xs text-gray-400">
              Integrity Solutions &mdash; Software Empresa
            </span>
          </div>
        </Tailwind>
      </Body>
    </Html>
  );
}
