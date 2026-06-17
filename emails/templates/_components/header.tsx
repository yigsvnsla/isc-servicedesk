import * as React from "react";
import { Section, Text, Img } from '@react-email/components';

type Props = { title?: string; logoUrl?: string };

export function Header({ title = 'Integrity Solutions', logoUrl }: Props) {
  return (
    <Section className="email-header bg-brand px-8 py-6">
      {logoUrl && (
        <Img src={logoUrl} alt="Integrity Solutions" className="h-8 mb-2" />
      )}
      <Text className="text-white font-poppins text-xl font-semibold m-0">
        {title}
      </Text>
    </Section>
  );
}
