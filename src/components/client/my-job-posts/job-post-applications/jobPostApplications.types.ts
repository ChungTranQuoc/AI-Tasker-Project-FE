import type { ExpertApplicationResponse } from "@/types/application.type";

/**
 * Các tab được hỗ trợ trong dialog danh sách application.
 * Union type giúp TypeScript chặn các giá trị tab không hợp lệ.
 */
export type ApplicationsTab = "all" | "unlocked";

/**
 * Proposal chắc chắn tồn tại sau khi component cha đã kiểm tra null.
 */
export type ApplicationProposal = NonNullable<
  ExpertApplicationResponse["proposal"]
>;

/**
 * Callback chung khi client muốn mở khóa proposal của một application.
 */
export type UnlockApplicationHandler = (
  application: ExpertApplicationResponse,
) => void;
