import * as React from "react";
import { Section, Text } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Footer } from './_components/footer';
import { GoVar } from './_components/go-var';

export default function SLABreached() {
  return (
    <Layout>
      <Header title="SLA Breached" />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="SLA breached" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          The <GoVar name="SLA.Type" /> SLA for &quot;<GoVar name="Conversation.Subject" />&quot; has been breached.
        </Text>
        <Section className="bg-red-50 border border-red-200 rounded-lg p-4">
          <Text className="text-red-800 font-raleway text-sm m-0">
            Breached at: <GoVar name="SLA.BreachedAt" />
          </Text>
        </Section>
        <Text className="email-text text-gray-800 font-raleway text-base mt-4">
          Reference: <GoVar name="Conversation.ReferenceNumber" />
        </Text>
        <Footer />
      </Section>
    </Layout>
  );
}
