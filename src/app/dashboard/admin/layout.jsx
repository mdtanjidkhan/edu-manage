// import { requireRole } from "@/lib/core/session";


// const AdminLayout = async({children}) => {
//   await requireRole("admin");
//     return children;
// };

// export default AdminLayout;


import { requireRole } from "@/lib/core/session";
import DemoBanner from "@/components/demo/DemoBanner";

const AdminLayout = async ({ children }) => {
  await requireRole("admin");

  return (
    <>
      <DemoBanner />
      {children}
    </>
  );
};

export default AdminLayout;