export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-[12px] border border-border bg-card p-6 shadow-lg">
        {children}
      </div>
    </div>
  );
}
