import * as React from 'react';

interface EmailTemplateProps {
  firstName: string;
  code: string;
}

export function EmailTemplate({ firstName, code }: EmailTemplateProps) {
  return (
    <div>
      <h1>Hey!, {firstName}!</h1>
      <p>Your verification code is: {code}</p>
    </div>
  );
}