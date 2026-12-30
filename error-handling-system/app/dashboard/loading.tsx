export default function DashboardLoading() {
  return (
    <main
      className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-slate-600"
      role="status"
      aria-live="polite"
    >
      <span
        className="h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700"
        aria-hidden="true"
      />
      <span className="text-sm font-medium">Loading university dashboard...</span>
    </main>
  );
}
