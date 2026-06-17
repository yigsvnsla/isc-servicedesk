import * as React from "react";
import { Section, Text } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Footer } from './_components/footer';
import { GoVar } from './_components/go-var';

export default function Mentioned() {
  return (
    <Layout>
      <Header title="You were mentioned" />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="Mentioned" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          <GoVar name="Author.FullName" /> mentioned you in a conversation.
        </Text>
        <Section className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <Text className="text-gray-700 font-raleway text-sm italic m-0">
            &ldquo;<GoVar name="Message.Excerpt" />&rdquo;
          </Text>
        </Section>
        <Text className="email-text text-gray-800 font-raleway text-base mt-4">
          Conversation: <GoVar name="Conversation.Subject" />
        </Text>
        <Text className="email-text text-gray-800 font-raleway text-base">
          Reference: <GoVar name="Conversation.ReferenceNumber" />
        </Text>
        <Footer />
      </Section>
    </Layout>
  );
}
