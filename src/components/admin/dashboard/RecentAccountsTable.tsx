import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AdminRecentAccount } from "@/types/admin-dashboard";
import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { useMemo } from "react";
import { getInitials, getRoleBadgeClass, getStatusBadgeClass } from "./adminHepter";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/myJobPostFormat";
import { Skeleton } from "@/components/ui/skeleton";

const roleLabels = {
  ADMIN: "Quản trị viên",
  CLIENT: "Khách hàng",
  EXPERT: "Chuyên gia",
} as const;

const statusLabels = {
  ACTIVE: "Đang hoạt động",
  BANNED: "Đã cấm",
  INACTIVE: "Không hoạt động",
  LOCKED: "Đã khóa",
} as const;

function RecentAccountsTable({
  data,
  loading,
}: {
  data: AdminRecentAccount[];
  loading?: boolean;
}) {
  const columns = useMemo<ColumnDef<AdminRecentAccount>[]>(
    () => [
      {
        accessorKey: "fullName",
        header: "Người dùng",
        cell: ({ row }) => {
          const account = row.original;
          const displayName =
            account.fullName || account.username || "Người dùng không xác định";

          return (
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={account.avatarUrl ?? undefined} />
                <AvatarFallback>{getInitials(displayName)}</AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <div className="break-words font-medium">{displayName}</div>
                <div className="break-words text-xs text-muted-foreground">
                  {account.username ? `@${account.username}` : "Chưa có tên đăng nhập"}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => (
          <span className="break-words text-muted-foreground">
            {row.original.email}
          </span>
        ),
      },
      {
        accessorKey: "role",
        header: "Vai trò",
        cell: ({ row }) => (
          <Badge className={getRoleBadgeClass(row.original.role)}>
            {roleLabels[row.original.role]}
          </Badge>
        ),
      },
      {
        accessorKey: "userStatus",
        header: "Trạng thái",
        cell: ({ row }) => (
          <Badge className={getStatusBadgeClass(row.original.userStatus)}>
            {statusLabels[row.original.userStatus]}
          </Badge>
        ),
      },
      {
        accessorKey: "createAt",
        header: "Ngày tạo",
        cell: ({ row }) => (
          <span className="text-muted-foreground">
            {formatDate(row.original.createAt)}
          </span>
        ),
      },
    ],
    [],
  );

  // TanStack Table exposes non-memoizable functions; this is expected and safe here.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (loading) {
    return <Skeleton className="h-[320px] w-full" />;
  }

  return (
    <div className="app-contained-table">
      <table className="w-full text-sm">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b bg-muted/40">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-12 text-center text-muted-foreground"
              >
                Không tìm thấy tài khoản gần đây.
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b last:border-0">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RecentAccountsTable;
