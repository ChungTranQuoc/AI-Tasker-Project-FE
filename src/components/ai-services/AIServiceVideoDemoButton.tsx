import { ExternalLink, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type AIServiceVideoDemoButtonProps = {
  allowExternalOpen?: boolean;
  compact?: boolean;
  className?: string;
  videoDemo?: string;
};

function getYoutubeEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, "");

    if (hostname === "youtu.be") {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "music.youtube.com"
    ) {
      if (parsedUrl.pathname.startsWith("/embed/")) {
        return url;
      }

      const videoId = parsedUrl.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    return null;
  } catch {
    return null;
  }
}

function isVideoFileUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    return /\.(mp4|webm|ogg|mov)$/i.test(parsedUrl.pathname);
  } catch {
    return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
  }
}

function isAudioFileUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    return /\.(mp3|wav|m4a|aac)$/i.test(parsedUrl.pathname);
  } catch {
    return /\.(mp3|wav|m4a|aac)(\?.*)?$/i.test(url);
  }
}

function getVideoDemoContent(videoDemo: string, allowExternalOpen: boolean) {
  const youtubeEmbedUrl = getYoutubeEmbedUrl(videoDemo);
  if (youtubeEmbedUrl) {
    return (
      <iframe
        src={youtubeEmbedUrl}
        title="Video demo dịch vụ AI"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="aspect-video w-full rounded-lg border bg-black"
      />
    );
  }

  if (isVideoFileUrl(videoDemo)) {
    return (
      <video
        src={videoDemo}
        controls
        className="aspect-video w-full rounded-lg border bg-black"
      >
        <track kind="captions" />
      </video>
    );
  }

  if (isAudioFileUrl(videoDemo)) {
    return (
      <div className="rounded-lg border bg-muted p-6">
        <p className="mb-4 text-sm font-medium text-foreground">
          Bản demo âm thanh
        </p>
        <audio src={videoDemo} controls className="w-full">
          <track kind="captions" />
        </audio>
      </div>
    );
  }

  if (!allowExternalOpen) {
    return (
      <div className="rounded-lg border bg-muted p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Không thể xem trước tệp demo này trong ứng dụng.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-muted p-6 text-center">
      <p className="text-sm text-muted-foreground">
        Không thể xem trước trực tiếp liên kết demo này. Hãy mở trong tab mới.
      </p>
      <Button asChild type="button" variant="outline" className="mt-4">
        <a href={videoDemo} target="_blank" rel="noreferrer">
          Mở bản demo
          <ExternalLink className="size-4" />
        </a>
      </Button>
    </div>
  );
}

function AIServiceVideoDemoButton({
  allowExternalOpen = true,
  compact = false,
  className,
  videoDemo,
}: AIServiceVideoDemoButtonProps) {
  const normalizedVideoDemo = videoDemo?.trim();
  const buttonClassName = cn(
    compact && "h-9 w-9 rounded-lg p-0",
    className,
  );

  if (!normalizedVideoDemo) {
    return (
      <Button
        type="button"
        variant="secondary"
        disabled
        className={cn("cursor-not-allowed opacity-70", buttonClassName)}
        aria-label={compact ? "Không có video demo" : undefined}
        title={compact ? "Không có video demo" : undefined}
      >
        <PlayCircle className="size-4" />
        {compact ? null : "Không có bản demo"}
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="secondary"
          className={buttonClassName}
          aria-label={compact ? "Xem video demo" : undefined}
          title={compact ? "Xem video demo" : undefined}
        >
          <PlayCircle className="size-4" />
          {compact ? null : "Xem bản demo"}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Video giới thiệu</DialogTitle>
          <DialogDescription>
            Xem trước bản demo dịch vụ AI trước khi thực hiện thao tác.
          </DialogDescription>
        </DialogHeader>

        {getVideoDemoContent(normalizedVideoDemo, allowExternalOpen)}
      </DialogContent>
    </Dialog>
  );
}

export default AIServiceVideoDemoButton;
