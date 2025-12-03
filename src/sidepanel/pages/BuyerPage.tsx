import { getUserById, type User } from 'lib';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export const BuyerPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    void getUserById(parseInt(id)).then((user) => {
      setUser(user);
      chrome.tabs.query({ active: true }).then(([tab]) => {
        chrome.tabs.sendMessage(tab.id!, {
          type: 'setVerifications',
          userId: user.id,
          emailVerified: user.emailVerified,
          phoneVerified: user.phoneVerified,
        });
      });
    });
  }, [id]);

  return user ? (
    <div className="space-y-6">
      <section className="rounded-lg bg-white-alpha-50 p-6 border border-white-alpha-200">
        <h2 className="text-lg font-medium mb-3">Buyer</h2>
        <p className="text-muted text-sm mb-4">
          Buyer ID: {id || 'No ID provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Name: {user?.name || 'No name provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Email: {user?.email || 'No email provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Email Verified: {user?.emailVerified ? 'Yes' : 'No'}
        </p>
        <p className="text-muted text-sm mb-4">
          Phone: {user?.phone || 'No phone provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Phone Verified: {user?.phoneVerified ? 'Yes' : 'No'}
        </p>
        <p className="text-muted text-sm mb-4">
          Role: {user?.role || 'No role provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Status: {user?.status || 'No status provided'}
        </p>
        <p className="text-muted text-sm mb-4">
          Joined Date: {user?.joinedDate || 'No joined date provided'}
        </p>
      </section>
    </div>
  ) : (
    <div className="space-y-6">
      <p className="text-muted text-sm">No user found</p>
    </div>
  );
};
