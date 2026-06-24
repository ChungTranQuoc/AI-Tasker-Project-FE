import {
  Bot,
  FilePenLine,
  MessageCircle,
  Pencil,
  X,
} from "lucide-react";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";
import MyAIServiceOrderRequests from "./MyAIServiceOrderRequests";

function MyAIServiceCard({ service }: { service: AIService }) {
  return (
    <Card className="overflow-hidden shadow-none">
      <div className="grid min-h-56 md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="flex min-h-48 items-center justify-center bg-muted">
          {service.serviceImage ? (
            <img src={service.serviceImage} alt="" className="size-full object-cover" />
          ) : (
            <Bot className="size-14 text-muted-foreground" />
          )}
        </div>

        <div className="flex min-w-0 flex-col p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <MyAIServiceOrderRequests />
              <h2 className="text-xl font-bold">{service.serviceName}</h2>
              {service.serviceStatus && (
                <Badge variant="outline">
                  {formatAIServiceStatus(service.serviceStatus)}
                </Badge>
              )}
            </div>
            <p className="text-xl font-bold">
              {formatServiceFee(service.serviceFee, service.currency)}
            </p>
          </div>

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {getAIServiceText(service.serviceDescription)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.category && (
              <Badge variant="outline">{service.category.categoryName}</Badge>
            )}
            {service.skills.map((skill) => (
              <Badge key={skill.skillId} variant="secondary">
                {skill.skillName}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2 border-t p-5">
        <AIServiceVideoDemoButton videoDemo={service.videoDemo} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost">
              <Pencil className="size-4" /> Edit
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Pencil className="size-4" /> Edit status
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FilePenLine className="size-4" /> Edit service
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button type="button" variant="outline">
          <MessageCircle className="size-4" /> Comment
        </Button>
        <Button type="button" variant="ghost" className="text-red-600 hover:text-red-700">
          <X className="size-4" /> Delete
        </Button>
      </div>
    </Card>
  );
}

export default MyAIServiceCard;
