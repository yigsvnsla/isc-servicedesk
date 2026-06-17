import * as React from "react";
import { Section, Text, Button } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Footer } from './_components/footer';
import { GoVar } from './_components/go-var';

export default function CSATRequest() {
  return (
    <Layout>
      <Header title="How did we do?" />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="CSAT Survey" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          We&apos;d love your feedback on your recent support experience for &quot;<GoVar name="Conversation.Subject" />&quot;.
        </Text>
        <Section className="bg-gray-50 rounded-lg p-6 text-center">
          <Button
            href="___GO:CSAT.RatingURL___"
            className="bg-accent text-white font-poppins font-semibold px-6 py-3 rounded-lg"
          >
            Rate your experience
          </Button>
        </Section>
        <Text className="email-muted text-sm text-gray-500 font-raleway mt-4">
          This survey expires in <GoVar name="CSAT.ExpiresIn" /> days.
        </Text>
        <Text className="email-text text-gray-800 font-raleway text-base">
          Reference: <GoVar name="Conversation.ReferenceNumber" />
        </Text>
        <Footer />
      </Section>
    </Layout>
  );
}
