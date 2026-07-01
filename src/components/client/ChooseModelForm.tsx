import { Bot, PenLine } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";

const modelJobPost = [
  {
    label: "Use AI Analysis",
    value: "ai",
    description:
      "Let AI analyze your job post, suggest skills, and improve your requirement.",
    icon: Bot,
    url: `${ROUTES.CLIENT_PAGE}/${ROUTES.FORMCREATEJOBPOST}?mode=ai`,
  },
  {
    label: "Write Manually",
    value: "manual",
    description:
      "Create your job post manually with full control over title, description, skills, and budget.",
    icon: PenLine,
    url: `${ROUTES.CLIENT_PAGE}/${ROUTES.FORMCREATEJOBPOST}?mode=manual`,
  },
];

function ChooseModelForm() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4 py-10">
      <div className="w-full">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            How do you want to create your job post?
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            Choose a creation method that fits your workflow.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {modelJobPost.map((item) => {
            const Icon = item.icon;

            return (
              <Button
                key={item.value}
                asChild
                variant="outline"
                className="
                  group h-auto justify-start rounded-2xl border-2 bg-card p-6 text-left
                  shadow-sm transition-all duration-200
                  hover:-translate-y-1 hover:border-primary hover:bg-muted hover:shadow-lg
                "
              >
                <Link to={item.url} className="flex w-full items-start gap-5">
                  <div
                    className="
                      flex size-14 shrink-0 items-center justify-center rounded-2xl
                      bg-muted text-primary transition-colors
                      group-hover:bg-primary group-hover:text-primary-foreground
                    "
                  >
                    <Icon className="size-7" />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-foreground">
                      {item.label}
                    </h2>

                    <p className="mt-2 whitespace-normal text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-5 text-sm font-semibold text-foreground">
                      Continue →
                    </div>
                  </div>
                </Link>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ChooseModelForm;
