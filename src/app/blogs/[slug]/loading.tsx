import { LoadingIndicator } from "@/components/LoadingIndicator";

export default function BlogDetailsLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <LoadingIndicator />
    </div>
  );
}
