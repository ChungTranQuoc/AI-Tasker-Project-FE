import MyPurchasedServices from "@/components/client/my-services/MyPurchasedServices";
import MyAIServices from "@/components/expert/my-ai-services/MyAIServices";
import { ROUTES } from "@/models/routePath";
import { useLocation } from "react-router-dom";

function MyAIServicesRoute() {
  const { pathname } = useLocation();
  const isClient = pathname.startsWith(ROUTES.CLIENT_PAGE);

  return isClient ? <MyPurchasedServices /> : <MyAIServices />;
}

export default MyAIServicesRoute;
