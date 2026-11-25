import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex  w-full h-screen items-center justify-center">
      {/* <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-sm"> */}
      {children}
      {/* </div> */}
    </main>
  );
}
