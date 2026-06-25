import { Skeleton } from "@/components/ui/skeleton";

function InvitationRowsSkeleton() {
  return (
    <>
      {/* sẽ tạo ra mảng có 4 phần tử: */}
      {Array.from({ length: 4 }).map((_, index) => (
        <tr key={index} className="border-t">
          <td className="px-6 py-5">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="mt-2 h-4 w-44" />
          </td>
          <td className="px-6 py-5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="mt-2 h-4 w-44" />
          </td>
          <td className="px-6 py-5">
            <Skeleton className="h-5 w-24 rounded-full" />
          </td>
          <td className="px-6 py-5">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="mt-2 h-4 w-36" />
          </td>
          <td className="px-6 py-5 text-right">
            <Skeleton className="ml-auto h-8 w-20" />
          </td>
        </tr>
      ))}
    </>
  );
}

export default InvitationRowsSkeleton;
