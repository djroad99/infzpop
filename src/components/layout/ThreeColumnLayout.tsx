import Sidebar from './Sidebar';
import RightPanel from './RightPanel';

export default function ThreeColumnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="ml-[220px] mr-[280px] min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-6">
          {children}
        </div>
      </main>
      <RightPanel />
    </div>
  );
}
