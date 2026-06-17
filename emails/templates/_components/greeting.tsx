import * as React from "react";
import { Text } from '@react-email/components';
import { GoVar } from './go-var';

export function Greeting() {
  return (
    <Text className="email-text text-gray-800 font-raleway text-base">
      Dear <GoVar name="Recipient.FirstName" />,
    </Text>
  );
}
