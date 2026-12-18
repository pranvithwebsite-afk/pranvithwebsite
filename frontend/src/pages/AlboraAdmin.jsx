import React, { useEffect } from 'react';

// pranvithdop.com/albora/admin is only a short address: the ALBORA AI dashboard,
// and its sign-in, live on the licence server.
const DASHBOARD = 'https://albora-license.alboraai.workers.dev/';

const AlboraAdmin = () => {
  useEffect(() => {
    window.location.replace(DASHBOARD);
  }, []);

  return (
    <main className="site-gradient-bg min-h-screen px-6 pt-28 text-center text-white">
      <p>
        Opening the ALBORA AI dashboard… <a className="underline" href={DASHBOARD}>Continue</a>
      </p>
    </main>
  );
};

export default AlboraAdmin;
