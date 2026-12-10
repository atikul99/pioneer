export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear().toLocaleString("bn-BD", {
    useGrouping: false,
  });

  return (
    <footer className="bg-green-600 text-white/80 text-center text-sm py-4">
      © {year} Urno IT. সর্বস্বত্ব সংরক্ষিত।
    </footer>
  );
}