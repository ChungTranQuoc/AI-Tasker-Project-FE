import type { FormEvent } from "react";
import { Bot, FileText, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  AIServiceStatusFilter,
  ContentTab,
  JobPostStatusFilter,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";
import {
  aiServiceStatusOptions,
  jobPostStatusOptions,
} from "@/features/admin/content-moderation/utils/contentModerationOptions";
import { statusLabel } from "@/features/admin/content-moderation/utils/statusLabel";

type ContentModerationFiltersProps = {
  aiServiceStatus: AIServiceStatusFilter;
  jobPostStatus: JobPostStatusFilter;
  searchDraft: string;
  tab: ContentTab;
  onAIServiceStatusChange: (status: AIServiceStatusFilter) => void;
  onJobPostStatusChange: (status: JobPostStatusFilter) => void;
  onSearchDraftChange: (value: string) => void;
  onSearchSubmit: () => void;
  onTabChange: (tab: ContentTab) => void;
};

function ContentModerationFilters({
  aiServiceStatus,
  jobPostStatus,
  searchDraft,
  tab,
  onAIServiceStatusChange,
  onJobPostStatusChange,
  onSearchDraftChange,
  onSearchSubmit,
  onTabChange,
}: ContentModerationFiltersProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <Card>
      <CardContent className="space-y-4 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex rounded-md border p-1">
            <Button
              type="button"
              size="sm"
              variant={tab === "JOB_POST" ? "default" : "ghost"}
              onClick={() => onTabChange("JOB_POST")}
            >
              <FileText className="size-4" />
              Bài đăng dự án
            </Button>
            <Button
              type="button"
              size="sm"
              variant={tab === "AI_SERVICE" ? "default" : "ghost"}
              onClick={() => onTabChange("AI_SERVICE")}
            >
              <Bot className="size-4" />
              Dịch vụ AI
            </Button>
          </div>

          <form
            className="grid gap-3 lg:grid-cols-[minmax(0,280px)_200px_auto]"
            onSubmit={handleSubmit}
          >
            <Input
              value={searchDraft}
              placeholder="Tìm theo tiêu đề, chủ sở hữu, email..."
              onChange={(event) => onSearchDraftChange(event.target.value)}
            />
            {tab === "JOB_POST" ? (
              <Select
                value={jobPostStatus}
                onValueChange={(value) =>
                  onJobPostStatusChange(value as JobPostStatusFilter)
                }
              >
                <SelectTrigger className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {jobPostStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status === "ALL" ? "Tất cả trạng thái" : statusLabel(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Select
                value={aiServiceStatus}
                onValueChange={(value) =>
                  onAIServiceStatusChange(value as AIServiceStatusFilter)
                }
              >
                <SelectTrigger className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {aiServiceStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status === "ALL" ? "Tất cả trạng thái" : statusLabel(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button type="submit">
              <Search className="size-4" />
              Tìm kiếm
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

export default ContentModerationFilters;
