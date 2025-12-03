import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Tag from './components/Tag';

export default function ContentApp() {
  const [url, setUrl] = useState<string | null>(null);
  const [verifications, setVerifications] = useState<
    (React.ReactPortal | undefined)[]
  >([]);

  useEffect(() => {
    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === 'urlChanged') {
        setUrl(message.url);
      } else if (message.type === 'setVerifications') {
        const { userId, emailVerified, phoneVerified } = message;
        const emailPortal = injectEmailVerification(userId, emailVerified);
        const phonePortal = injectPhoneVerification(userId, phoneVerified);
        setVerifications([emailPortal, phonePortal]);
      }
    });
  }, []);

  return verifications;
}

function injectEmailVerification(userId: string, emailVerified: boolean) {
  const userEmails = document.getElementsByClassName('user-email');
  if (userEmails.length > 0) {
    return createPortal(
      <Tag variant={emailVerified ? 'success' : 'error'}>
        {emailVerified ? 'Verified' : 'Unverified'}
      </Tag>,
      userEmails[0]
    );
  }
}

function injectPhoneVerification(userId: string, phoneVerified: boolean) {
  const userPhones = document.getElementsByClassName('user-phone');
  if (userPhones.length > 0) {
    return createPortal(
      <Tag variant={phoneVerified ? 'success' : 'error'}>
        {phoneVerified ? 'Verified' : 'Unverified'}
      </Tag>,
      userPhones[0]
    );
  }
}
