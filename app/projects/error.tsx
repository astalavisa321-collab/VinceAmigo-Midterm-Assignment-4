
"use client";

export default function Error({
  error,
  retry,
  reset,
}: {
  error: Error;
  retry?: () => void;
  reset?: () => void;
}) {
  const handleRetry = retry ?? reset;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Error loading project
      </h1>

      <p className="mt-2 text-red-500">
        {error.message}
      </p>

      <button
        onClick={handleRetry}
        className="mt-4 inline-block underline"
      >
        Try again
      </button>
    </main>
  );
}
