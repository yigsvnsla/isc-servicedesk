import * as React from "react";
import { Section, Text } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Footer } from './_components/footer';
import { GoVar } from './_components/go-var';

export default function ConversationAssigned() {
  return (
    <Layout>
      <Header title="You have a new assignment" />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="Conversation assigned" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          You have been assigned to conversation &quot;<GoVar name="Conversation.Subject" />&quot; by <GoVar name="Author.FullName" />.
        </Text>
        <Text className="email-text text-gray-800 font-raleway text-base">
          Reference: <GoVar name="Conversation.ReferenceNumber" />
        </Text>
        <Footer />
      </Section>
    </Layout>
  );
}
