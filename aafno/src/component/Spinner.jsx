export default function Spinner({ size = "md" }) {
  const sizes = { sm: "h-5 w-5", md: "h-8 w-8", lg: "h-12 w-12" };
  return (
    <div className="flex justify-center items-center py-12">
      <div
        className={`${sizes[size]} border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin`}
      />
    </div>
  );
}
