import { useMemo, useState } from "react";
import {
  Ban,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  RefreshCcw,
  Search,
  UserX,
  Users,
} from "lucide-react";
import { useSelector } from "react-redux";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  useActivateAdminUser,
  useAdminUserDetail,
  useAdminUsers,
  useBanAdminUser,
  useDeactivateAdminUser,
  useUpdateAdminUser,
} from "@/hooks/useAdminUsers";
import {
  formatDate,
  getInitials,
  getRoleBadgeClass,
  getStatusBadgeClass,
} from "@/components/admin/dashboard/adminHepter";
import type { RootState } from "@/redux/store";
import type { AdminRole, AdminUserStatus } from "@/types/admin-dashboard";
import type {
  AdminUserAccount,
  AdminUserUpdatePayload,
} from "@/types/admin-user.type";

type FilterRole = AdminRole | "ALL";
type FilterStatus = AdminUserStatus | "ALL";

type EditFormState = {
  username: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  avatarUrl: string;
  role: AdminRole;
  userStatus: AdminUserStatus;
};

const roleOptions: AdminRole[] = ["CLIENT", "EXPERT", "ADMIN"];
const statusOptions: AdminUserStatus[] = [
  "ACTIVE",
  "INACTIVE",
  "BANNED",
  "LOCKED",
];

const roleLabels: Record<AdminRole, string> = {
  ADMIN: "Quản trị viên",
  CLIENT: "Khách hàng",
  EXPERT: "Chuyên gia",
};

const statusLabels: Record<AdminUserStatus, string> = {
  ACTIVE: "Đang hoạt động",
  BANNED: "Đã cấm",
  INACTIVE: "Không hoạt động",
  LOCKED: "Đã khóa",
};

const getEditFormState = (user?: AdminUserAccount | null): EditFormState => ({
  username: user?.username ?? "",
  email: user?.email ?? "",
  password: "",
  fullName: user?.fullName ?? "",
  phone: user?.phone ?? "",
  avatarUrl: user?.avatarUrl ?? "",
  role: user?.role ?? "CLIENT",
  userStatus: user?.userStatus ?? "ACTIVE",
});

function AdminUsersDashboard() {
  const currentAdminId = useSelector(
    (state: RootState) => state.currentUser?.userId ?? null,
  );
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<FilterRole>("ALL");
  const [status, setStatus] = useState<FilterStatus>("ALL");
  const [editTarget, setEditTarget] = useState<AdminUserAccount | null>(null);
  const [formState, setFormState] = useState<EditFormState>(
    getEditFormState(null),
  );

  const usersRequest = useMemo(
    () => ({
      page,
      size: 10,
      sortBy: "createAt",
      sortDirection: "DESCENDING" as const,
      search: search.trim() || undefined,
      filter: {
        role: role === "ALL" ? undefined : role,
        userStatus: status === "ALL" ? undefined : status,
      },
    }),
    [page, role, search, status],
  );

  const usersQuery = useAdminUsers(usersRequest);
  const editDetailQuery = useAdminUserDetail(editTarget?.userId);
  const updateMutation = useUpdateAdminUser();
  const banMutation = useBanAdminUser();
  const activateMutation = useActivateAdminUser();
  const deactivateMutation = useDeactivateAdminUser();

  const users = usersQuery.data?.content ?? [];
  const meta = usersQuery.data?.metaData;

  const resetToFirstPage = () => setPage(0);

  const openEditDialog = (user: AdminUserAccount) => {
    setEditTarget(user);
    setFormState(getEditFormState(user));
  };

  const closeEditDialog = () => {
    setEditTarget(null);
    setFormState(getEditFormState(null));
  };

  const updateFormField = <TKey extends keyof EditFormState>(
    key: TKey,
    value: EditFormState[TKey],
  ) => {
    setFormState((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSave = () => {
    if (!editTarget) return;

    const payload: AdminUserUpdatePayload = {
      username: formState.username.trim() || undefined,
      email: formState.email.trim(),
      fullName: formState.fullName.trim(),
      phone: formState.phone.trim(),
      avatarUrl: formState.avatarUrl.trim() || null,
      role: formState.role,
      userStatus: formState.userStatus,
    };

    if (formState.password.trim()) {
      payload.password = formState.password.trim();
    }

    updateMutation.mutate(
      {
        userId: editTarget.userId,
        payload,
      },
      {
        onSuccess: closeEditDialog,
      },
    );
  };

  const isMutatingStatus =
    banMutation.isPending ||
    activateMutation.isPending ||
    deactivateMutation.isPending;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold uppercase text-primary">
            <Users className="size-4" />
            Quản trị viên
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Người dùng</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Tìm kiếm, xem xét và cập nhật tài khoản trên nền tảng.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={usersQuery.isFetching}
          onClick={() => void usersQuery.refetch()}
        >
          <RefreshCcw
            className={
              usersQuery.isFetching ? "size-4 animate-spin" : "size-4"
            }
          />
          Làm mới
        </Button>
      </div>

      <Card className="rounded-md border bg-card">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle>Danh sách tài khoản</CardTitle>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => {
                    resetToFirstPage();
                    setSearch(event.target.value);
                  }}
                  placeholder="Tìm theo tên, email, tên người dùng, số điện thoại"
                  className="pl-9"
                />
              </div>

              <Select
                value={role}
                onValueChange={(value) => {
                  resetToFirstPage();
                  setRole(value as FilterRole);
                }}
              >
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Tất cả vai trò</SelectItem>
                  {roleOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {roleLabels[item]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={status}
                onValueChange={(value) => {
                  resetToFirstPage();
                  setStatus(value as FilterStatus);
                }}
              >
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                  {statusOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {statusLabels[item]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Người dùng</th>
                  <th className="px-4 py-4">Liên hệ</th>
                  <th className="px-4 py-4">Vai trò</th>
                  <th className="px-4 py-4">Trạng thái</th>
                  <th className="px-4 py-4">Ngày tạo</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {usersQuery.isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Đang tải người dùng...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!usersQuery.isLoading && users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-14 text-center text-muted-foreground"
                    >
                      Không tìm thấy người dùng.
                    </td>
                  </tr>
                ) : null}

                {users.map((user) => {
                  const displayName =
                    user.fullName || user.username || user.email || "Người dùng";
                  const isCurrentAdmin = user.userId === currentAdminId;

                  return (
                    <tr
                      key={user.userId}
                      className="border-t transition-colors hover:bg-muted/30"
                    >
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={user.avatarUrl ?? undefined} />
                            <AvatarFallback>
                              {getInitials(displayName)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="break-words font-semibold">
                              {displayName}
                            </div>
                            <div className="break-words text-xs text-muted-foreground">
                              @{user.username || "chưa có tên người dùng"} · #{user.userId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-5 text-muted-foreground">
                        <div>{user.email}</div>
                        <div className="mt-1 text-xs">
                          {user.phone || "Không có số điện thoại"}
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <Badge className={getRoleBadgeClass(user.role)}>
                          {roleLabels[user.role]}
                        </Badge>
                      </td>
                      <td className="px-4 py-5">
                        <Badge
                          className={getStatusBadgeClass(user.userStatus)}
                        >
                          {statusLabels[user.userStatus]}
                        </Badge>
                      </td>
                      <td className="px-4 py-5 text-muted-foreground">
                        {formatDate(user.createAt)}
                      </td>
                      <td className="px-4 py-5">
                        <div className="grid justify-items-end gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            className="w-32 justify-center"
                            onClick={() => openEditDialog(user)}
                          >
                            <Edit3 className="size-4" />
                            Chỉnh sửa
                          </Button>
                          {user.userStatus === "ACTIVE" ? (
                            <Button
                              type="button"
                              variant="outline"
                              className="w-32 justify-center"
                              disabled={isMutatingStatus || isCurrentAdmin}
                              onClick={() => banMutation.mutate(user.userId)}
                            >
                              <Ban className="size-4" />
                              Khóa
                            </Button>
                          ) : (
                            <Button
                              type="button"
                              variant="outline"
                              className="w-32 justify-center"
                              disabled={isMutatingStatus}
                              onClick={() =>
                                activateMutation.mutate(user.userId)
                              }
                            >
                              <CheckCircle2 className="size-4" />
                              Kích hoạt
                            </Button>
                          )}
                          <Button
                            type="button"
                            variant="outline"
                            className="w-32 justify-center"
                            disabled={isMutatingStatus || isCurrentAdmin}
                            onClick={() =>
                              deactivateMutation.mutate(user.userId)
                            }
                          >
                            <UserX className="size-4" />
                            Vô hiệu hóa
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t px-4 py-3">
            <div className="text-sm text-muted-foreground">
              Trang <span className="font-medium text-foreground">{page + 1}</span>
              {meta ? (
                <>
                  {" "}
                  · Đang hiển thị{" "}
                  <span className="font-medium text-foreground">
                    {meta.currentElements}
                  </span>{" "}
                  người dùng
                </>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasPrevious || usersQuery.isFetching}
                onClick={() => setPage((value) => Math.max(value - 1, 0))}
              >
                <ChevronLeft className="size-4" />
                Trước
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || usersQuery.isFetching}
                onClick={() => setPage((value) => value + 1)}
              >
                Tiếp
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) closeEditDialog();
        }}
      >
        <DialogContent className="max-h-[92vh] !w-[min(900px,calc(100vw-2rem))] !max-w-none overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa tài khoản</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin định danh, vai trò, trạng thái và mật khẩu tùy chọn.
            </DialogDescription>
          </DialogHeader>

          {editDetailQuery.isLoading ? (
            <div className="flex items-center gap-2 py-8 text-muted-foreground">
              <Spinner />
              Đang tải tài khoản...
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel>Tên người dùng</FieldLabel>
                <Input
                  value={formState.username}
                  onChange={(event) =>
                    updateFormField("username", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    updateFormField("email", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Họ và tên</FieldLabel>
                <Input
                  value={formState.fullName}
                  onChange={(event) =>
                    updateFormField("fullName", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Số điện thoại</FieldLabel>
                <Input
                  value={formState.phone}
                  onChange={(event) =>
                    updateFormField("phone", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Vai trò</FieldLabel>
                <Select
                  value={formState.role}
                  onValueChange={(value) =>
                    updateFormField("role", value as AdminRole)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Vai trò" />
                  </SelectTrigger>
                  <SelectContent>
                    {roleOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {roleLabels[item]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Trạng thái</FieldLabel>
                <Select
                  value={formState.userStatus}
                  onValueChange={(value) =>
                    updateFormField("userStatus", value as AdminUserStatus)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {statusLabels[item]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>URL ảnh đại diện</FieldLabel>
                <Input
                  value={formState.avatarUrl}
                  onChange={(event) =>
                    updateFormField("avatarUrl", event.target.value)
                  }
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>Mật khẩu mới</FieldLabel>
                <Input
                  type="password"
                  value={formState.password}
                  placeholder="Để trống nếu muốn giữ mật khẩu hiện tại"
                  onChange={(event) =>
                    updateFormField("password", event.target.value)
                  }
                />
              </Field>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={updateMutation.isPending}
              onClick={closeEditDialog}
            >
              Hủy
            </Button>
            <Button
              type="button"
              disabled={
                updateMutation.isPending ||
                editDetailQuery.isLoading ||
                !formState.email.trim()
              }
              onClick={handleSave}
            >
              {updateMutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default AdminUsersDashboard;
