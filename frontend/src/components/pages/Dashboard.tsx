import React, { lazy, Suspense } from "react";

// Lazy load the sections
const LeftSection = lazy(() => import("../LeftSection"));
const RightSection = lazy(() => import("../RightSection"));

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full gap-4">
      <Suspense
        fallback={
          <div className="w-full p-4 text-center text-gray-500">
            Loading Left Section...
          </div>
        }
      >
        <LeftSection />
      </Suspense>

      <Suspense
        fallback={
          <div className="w-full p-4 text-center text-gray-500">
            Loading Right Section...
          </div>
        }
      >
        <RightSection />
      </Suspense>
    </div>
  );
};

export default Dashboard;
