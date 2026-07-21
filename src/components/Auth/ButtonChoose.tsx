import { useNavigate } from "react-router-dom";
import { Briefcase, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/models/routePath";

const registrationRoles = [
  {
    label: "Client",
    value: "CLIENT",
    description: "Post projects, review proposals, and manage delivery.",
    icon: Briefcase,
  },
  {
    label: "Expert",
    value: "EXPERT",
    description: "Offer AI services, receive invitations, and track earnings.",
    icon: UserRound,
  },
];

function ButtonChoose() {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <Card className="w-full max-w-4xl">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl">Create your account</CardTitle>
          <CardDescription>
            Choose the account type that matches how you use AITasker.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {registrationRoles.map((role) => (
            <Button
              key={role.value}
              type="button"
              variant="outline"
              className={`h-56 flex-col gap-4 p-6 text-center ${
                role.value === "CLIENT"
                  ? "border-orange-200 bg-orange-50 hover:bg-orange-100"
                  : "bg-white hover:bg-muted"
              }`}
              onClick={() =>
                navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.FORM_FIELD}`, {
                  state: { role: role.value },
                })
              }
            >
              <role.icon className="!size-14" />
              <span className="text-2xl font-semibold">{role.label}</span>
              <span className="whitespace-normal text-sm font-normal text-muted-foreground">
                {role.description}
              </span>
            </Button>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

export default ButtonChoose;
