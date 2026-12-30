export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div>Main Layout</div>
      {children}
    </div>
  );
}
