import SiteNav from "@/components/SiteNav";
import WorkTable from "@/components/WorkTable";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-black pt-20 sm:pt-24">
      <SiteNav />
      <WorkTable />
    </main>
  );
}
