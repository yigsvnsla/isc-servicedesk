import * as React from "react";
import { Section, Text } from '@react-email/components';

type Props = { label: string };

export function NotificationBadge({ label }: Props) {
  return (
    <Section className="bg-accent rounded-lg px-4 py-2 inline-block mb-4">
      <Text className="text-white font-poppins text-sm font-medium m-0">
        {label}
      </Text>
    </Section>
  );
}
