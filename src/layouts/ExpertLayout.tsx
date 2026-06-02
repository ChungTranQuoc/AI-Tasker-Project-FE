import { Outlet } from "react-router-dom";

function ExpertLayout() {
  return (
    <div>
      <header>
        <h1>Expert Dashboard</h1>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default ExpertLayout;