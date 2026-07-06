import { useEffect, useMemo, useState } from "react";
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

  useEffect(() => {
    setFormState(getEditFormState(editDetailQuery.data ?? editTarget));
  }, [editDetailQuery.data, editTarget]);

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
            Admin
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Users</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Search, review, and update platform accounts.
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
          Refresh
        </Button>
      </div>

      <Card className="rounded-md border bg-card">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle>Account List</CardTitle>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => {
                    resetToFirstPage();
                    setSearch(event.target.value);
                  }}
                  placeholder="Search name, email, username, phone"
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
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All roles</SelectItem>
                  {roleOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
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
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All status</SelectItem>
                  {statusOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1040px] text-sm">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {usersQuery.isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Loading users...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!usersQuery.isLoading && users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-muted-foreground"
                    >
                      No users found.
                    </td>
                  </tr>
                ) : null}

                {users.map((user) => {
                  const displayName =
                    user.fullName || user.username || user.email || "User";
                  const isCurrentAdmin = user.userId === currentAdminId;

                  return (
                    <tr
                      key={user.userId}
                      className="border-t transition-colors hover:bg-muted/30"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={user.avatarUrl ?? undefined} />
                            <AvatarFallback>
                              {getInitials(displayName)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="truncate font-semibold">
                              {displayName}
                            </div>
                            <div className="truncate text-xs text-muted-foreground">
                              @{user.username || "no-username"} · #{user.userId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-muted-foreground">
                        <div>{user.email}</div>
                        <div className="mt-1 text-xs">
                          {user.phone || "No phone"}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <Badge className={getRoleBadgeClass(user.role)}>
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-5">
                        <Badge
                          className={getStatusBadgeClass(user.userStatus)}
                        >
                          {user.userStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-5 text-muted-foreground">
                        {formatDate(user.createAt)}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => openEditDialog(user)}
                          >
                            <Edit3 className="size-4" />
                            Edit
                          </Button>
                          {user.userStatus === "ACTIVE" ? (
                            <Button
                              type="button"
                              variant="outline"
                              disabled={isMutatingStatus || isCurrentAdmin}
                              onClick={() => banMutation.mutate(user.userId)}
                            >
                              <Ban className="size-4" />
                              Ban
                            </Button>
                          ) : (
                            <Button
                              type="button"
                              variant="outline"
                              disabled={isMutatingStatus}
                              onClick={() =>
                                activateMutation.mutate(user.userId)
                              }
                            >
                              <CheckCircle2 className="size-4" />
                              Activate
                            </Button>
                          )}
                          <Button
                            type="button"
                            variant="outline"
                            disabled={isMutatingStatus || isCurrentAdmin}
                            onClick={() =>
                              deactivateMutation.mutate(user.userId)
                            }
                          >
                            <UserX className="size-4" />
                            Deactivate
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
              Page <span className="font-medium text-foreground">{page + 1}</span>
              {meta ? (
                <>
                  {" "}
                  · Showing{" "}
                  <span className="font-medium text-foreground">
                    {meta.currentElements}
                  </span>{" "}
                  users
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
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || usersQuery.isFetching}
                onClick={() => setPage((value) => value + 1)}
              >
                Next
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
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Account</DialogTitle>
            <DialogDescription>
              Update account identity, role, status, and optional password.
            </DialogDescription>
          </DialogHeader>

          {editDetailQuery.isLoading ? (
            <div className="flex items-center gap-2 py-8 text-muted-foreground">
              <Spinner />
              Loading account...
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel>Username</FieldLabel>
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
                <FieldLabel>Full Name</FieldLabel>
                <Input
                  value={formState.fullName}
                  onChange={(event) =>
                    updateFormField("fullName", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Phone</FieldLabel>
                <Input
                  value={formState.phone}
                  onChange={(event) =>
                    updateFormField("phone", event.target.value)
                  }
                />
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <Select
                  value={formState.role}
                  onValueChange={(value) =>
                    updateFormField("role", value as AdminRole)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roleOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Status</FieldLabel>
                <Select
                  value={formState.userStatus}
                  onValueChange={(value) =>
                    updateFormField("userStatus", value as AdminUserStatus)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>Avatar URL</FieldLabel>
                <Input
                  value={formState.avatarUrl}
                  onChange={(event) =>
                    updateFormField("avatarUrl", event.target.value)
                  }
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>New Password</FieldLabel>
                <Input
                  type="password"
                  value={formState.password}
                  placeholder="Leave blank to keep current password"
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
              Cancel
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
              {updateMutation.isPending ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default AdminUsersDashboard;
