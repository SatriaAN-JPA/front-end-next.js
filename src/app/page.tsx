"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState({ ping: null, apps: null });
  const mainURL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080";

  useEffect(() => {
    const getPing = fetch(`${mainURL}/ping`)
      .then((res) => res.json())
      .then((data) => data.message)
      .catch(() => "Failed!");

    const getApps = fetch(`${mainURL}/apps`)
      .then((res) => res.json())
      .then((data) => data.message)
      .catch(() => "Failed!");

    Promise.all([getPing, getApps]).then(([pingMessage, appsMessage]) => {
      setStatus({ ping: pingMessage, apps: appsMessage });
    });
  }, [mainURL]);

  if (status.ping === null || status.apps === null) {
    return <p className="mt-10 text-gray-400 text-center">Loading ...</p>;
  }

  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="text-3xl font-bold">Task Manager App</h1>
      <p className="mt-3 text-gray-600">
        Backend Response (ping): {status.ping}
      </p>
      <p className="mt-3 text-gray-600">
        Backend Response (apps): {status.apps}
      </p>
    </div>
  );
}
