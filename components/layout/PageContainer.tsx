"use client";

import { ReactNode } from "react";

interface PageContainerProps {
  children?: ReactNode;
}

const PageContainer = ({ children }: PageContainerProps) => {
  return (
    <main
      className="bg-white rounded-s-lg w-full h-screen 
      p-4 border border-neutral-300 
      overflow-y-auto"
    >
      <div className="min-h-full ">{children || "PageContainer"}</div>
    </main>
  );
};

export default PageContainer;
