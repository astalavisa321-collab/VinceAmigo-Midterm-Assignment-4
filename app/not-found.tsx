
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Project Not Found
      </h1>

      <p className="mt-4">
        Sorry, the project you are looking for
        does not exist in our project collection.
      </p>

      <Link
        href="/"
        className="mt-4 inline-block underline"
      >
        Back to Home
      </Link>
    </main>
  );
}
