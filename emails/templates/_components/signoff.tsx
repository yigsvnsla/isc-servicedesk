import * as React from "react";
import { Text } from '@react-email/components';
import { GoVar } from './go-var';

export function Signoff() {
  return (
    <>
      <Text className="email-text text-gray-800 font-raleway text-base">
        Best regards,
      </Text>
      <Text className="email-text text-gray-800 font-raleway text-base font-medium">
        <GoVar name="Author.FullName" />
      </Text>
    </>
  );
}
