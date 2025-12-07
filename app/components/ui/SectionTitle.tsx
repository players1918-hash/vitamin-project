// app/components/AppSectionTitle.tsx
export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-lg font-semibold text-gray-900 mb-3">
      {title}
    </h2>
  );
}
