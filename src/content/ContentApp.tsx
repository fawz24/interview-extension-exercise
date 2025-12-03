import type { DocumentValidation, Property } from 'lib';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import DocumentValidations from './components/DocumentValidations';
import Tag from './components/Tag';

export default function ContentApp() {
  const [url, setUrl] = useState<string | null>(null);
  const [verificationPortals, setVerificationPortals] = useState<
    (React.ReactPortal | undefined)[]
  >([]);
  const [documentValidationPortal, setDocumentValidationPortal] = useState<
    React.ReactPortal | undefined
  >();
  const [property, setProperty] = useState<Property | undefined>();
  const [selectedDocument, setSelectedDocument] = useState<string>('');

  useEffect(() => {
    if (!property || !selectedDocument) {
      return;
    }

    const propertyDocument = property.documents.find(
      ({ id }) => id === selectedDocument
    );
    if (propertyDocument) {
      const documentValidation = injectDocumentValidations(
        propertyDocument.validations
      );
      setDocumentValidationPortal(documentValidation);
    }
  }, [property, selectedDocument]);

  useEffect(() => {
    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === 'urlChanged') {
        setUrl(message.url);
      } else if (message.type === 'setVerifications') {
        const { userId, emailVerified, phoneVerified } = message;
        const emailPortal = injectEmailVerification(userId, emailVerified);
        const phonePortal = injectPhoneVerification(userId, phoneVerified);
        setVerificationPortals([emailPortal, phonePortal]);
      } else if (message.type === 'fetchedPropertyDetails') {
        setProperty({ ...message.property });
        setSelectedDocument('');
      }
    });
  }, []);

  useEffect(() => {
    if (!url?.includes('/offers')) {
      return;
    }

    const propertyObserver = new MutationObserver((mutations) => {
      const propertySelected = mutations.some(
        (mutation) => mutation.attributeName === 'data-offer-id'
      );
      if (propertySelected) {
        setDocumentValidationPortal(undefined);
        chrome.runtime.sendMessage({
          type: 'propertySelected',
          propertyId: selectPropertyElement.dataset.offerId,
        });
      }
    });

    const documentObserver = new MutationObserver((mutations) => {
      const documentSelected = mutations.some(
        (mutation) => mutation.attributeName === 'data-document-id'
      );
      if (documentSelected) {
        setSelectedDocument(documentDetailElement.dataset.documentId!);
      }
    });

    const selectPropertyElement = document.getElementById('property-select')!;
    const documentDetailElement = document.getElementById('document-detail')!;

    propertyObserver.observe(selectPropertyElement, {
      attributes: true,
    });
    documentObserver.observe(documentDetailElement, {
      attributes: true,
    });

    return () => {
      propertyObserver.disconnect();
      documentObserver.disconnect();
    };
  }, [url]);

  return [...verificationPortals, documentValidationPortal];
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

function injectDocumentValidations(validations: DocumentValidation[]) {
  const documentDetail = document.querySelector(
    '#document-detail div:first-of-type'
  );
  if (documentDetail) {
    return createPortal(
      <DocumentValidations validations={validations} />,
      documentDetail
    );
  }
}
