import clsx from "clsx";

export function Container({ className, ...p }: React.ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...p} />;
}
