function ErrorMessage({ message }) {
  return (
    <div className="rounded-3xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-sm text-red-100">
      <p className="font-medium">Error</p>
      <p className="mt-2 text-sm text-red-200">{message}</p>
    </div>
  );
}

export default ErrorMessage;
