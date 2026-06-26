import { Bell, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type AIServiceOrderRequest = {
  orderId: number;
  clientName: string;
  clientTitle?: string;
  message?: string;
};

type MyAIServiceOrderRequestsProps = {
  requests?: AIServiceOrderRequest[];
};

function MyAIServiceOrderRequests({
  requests = [],
}: MyAIServiceOrderRequestsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="relative"
        >
          <Bell className="size-4" />
          {requests.length > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-semibold text-white">
              {requests.length}
            </span>
          )}
          <span className="sr-only">View service order requests</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-[min(24rem,calc(100vw-2rem))] p-2"
      >
        <DropdownMenuLabel>Service order requests</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {requests.length ? (
          <div className="space-y-2">
            {requests.map((request) => (
              <div
                key={request.orderId}
                className="rounded-lg border bg-background p-3"
              >
                <div className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <UserRound className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {request.clientName}
                    </p>
                    {request.clientTitle && (
                      <p className="text-xs text-muted-foreground">
                        {request.clientTitle} sent an order request
                      </p>
                    )}
                    {request.message && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {request.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Button type="button" size="sm" className="h-8">
                    Accept
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-8 text-red-600 hover:text-red-700"
                  >
                    Reject
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-8"
                  >
                    View client
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">
            No service order requests yet.
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default MyAIServiceOrderRequests;
