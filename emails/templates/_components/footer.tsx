import * as React from "react";
import { Section, Text } from '@react-email/components';
import { GoVar } from './go-var';

export function Footer() {
  return (
    <Section className="border-t border-gray-200 email-muted mt-6 pt-4">
      <Text className="text-gray-500 text-sm font-raleway m-0">
        Reference: <GoVar name="Conversation.ReferenceNumber" />
      </Text>
      <Text className="text-gray-400 text-xs font-raleway mt-2">
        Integrity Solutions &bull; <GoVar name="Author.Email" />
      </Text>
    </Section>
  );
}
