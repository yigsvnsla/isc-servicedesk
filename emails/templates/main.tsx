import * as React from "react";
import { Section, Text } from '@react-email/components';
import { Layout } from './_components/layout';
import { Header } from './_components/header';
import { Greeting } from './_components/greeting';
import { NotificationBadge } from './_components/notification-badge';
import { Signoff } from './_components/signoff';
import { Footer } from './_components/footer';

export default function MainTemplate() {
  return (
    <Layout>
      <Header />
      <Section className="px-8 py-4">
        <Greeting />
        <NotificationBadge label="New notification" />
        <Text className="email-text text-gray-800 font-raleway text-base leading-relaxed">
          ___CONTENT___
        </Text>
        <Signoff />
        <Footer />
      </Section>
    </Layout>
  );
}
