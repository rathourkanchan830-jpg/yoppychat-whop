import { useEffect } from 'react';
import { useWhop } from '@whop-sdk/react';

export default function Embed() {
  // The useWhop() hook provides user and company context automatically
  const { user, company, isEmbed, isLoading } = useWhop();

  useEffect(() => {
    // This effect runs when the SDK has finished loading
    if (!isLoading && isEmbed && user && company) {
      // If the SDK is done loading, the user is in the Whop embed,
      // and we have their user and company info, then they are authenticated.

      // Now, we send this info to our own API to get a secure token for Flask.
      fetch('/api/auth/whop-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, company }), // Send the contextual data
      })
        .then(res => res.json())
        .then(data => {
          if (data.token) {
            // Once we have the token, redirect the user to the Flask backend
            const flaskAppUrl = process.env.NEXT_PUBLIC_FLASK_APP_URL;
            window.location.href = `${flaskAppUrl}/whop/embed-auth?token=${data.token}`;
          } else {
            // Handle cases where token generation might fail
            console.error("Failed to retrieve auth token.");
          }
        });
    }
  }, [user, company, isEmbed, isLoading]);

  // Display a simple loading message to the user during the brief redirect process.
  return <div style={{ padding: '20px' }}>Authenticating...</div>;
}