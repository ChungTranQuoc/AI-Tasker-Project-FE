
import { Button } from "../ui/button";
import { Briefcase, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/models/routePath";

function ButtonChoose() {
  const navigate = useNavigate();


  return (
    <section className="min-h-screen bg-[#FAFAF7] px-6 py-12 flex items-center justify-center">
      <div className="w-full max-w-4xl min-h-[660px] rounded-3xl border bg-white px-10 shadow-sm">
        <div className="flex h-full min-h-[500px] flex-col justify-between">
          <div className="text-center">
            <h1 className="text-6xl font-bold tracking-tight mt-18">
              Create your account
            </h1>
            <p className="mt-3 text-xl text-muted-foreground">
              Choose the type of account you want to create.
            </p>
          </div>




          <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              className="h-62 flex-col gap-3 rounded-2xl text-3xl"
              onClick={() =>
                navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.FORM_FIELD}`, {
                  state: { role: "CLIENT" },
                })
              }
            >
              {/*  [&_svg] */}
              <Briefcase className="!h-20 !w-20" />
              Client
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-62 flex-col gap-3 rounded-2xl text-3xl"
              onClick={() =>
                navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.FORM_FIELD}`, {
                  state: { role: "EXPERT" }, //state này là của react-router-dom ,
                  //state túi dữ liệu React Router gửi qua trang khác
                  // // role là tên biến mình tự đặt có kiểu dữ liệu là String
                })
              }
            >
              <UserRound className="!h-20 !w-20" />
              Expert
            </Button>
          </div>





          <p className="mt-10 text-center text-lg text-muted-foreground">
            Select a role to continue registration.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ButtonChoose;
