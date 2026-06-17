import * as React from "react";
import { Section, Text } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Footer } from './_components/footer';
import { GoVar } from './_components/go-var';

export default function SLABreachWarning() {
  return (
    <Layout>
      <Header title="SLA Breach Warning" />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="SLA at risk" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          The <GoVar name="SLA.Type" /> SLA for &quot;<GoVar name="Conversation.Subject" />&quot; is at risk of breaching.
        </Text>
        <Section className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <Text className="text-amber-800 font-raleway text-sm m-0">
            ⚠ Deadline: <GoVar name="SLA.Deadline" />
          </Text>
          <Text className="text-amber-700 font-raleway text-sm mt-2">
            Time remaining: <GoVar name="SLA.Within" />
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
