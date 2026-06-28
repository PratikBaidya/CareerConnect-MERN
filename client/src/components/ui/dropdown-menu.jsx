import * as React from "react";
import { cn } from "@/lib/utils";

const DropdownMenuContext = React.createContext({});

const DropdownMenu = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      <div ref={ref} className="relative inline-block">{children}</div>
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = React.forwardRef(({ asChild, children, ...props }, ref) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  const child = asChild ? React.Children.only(children) : null;
  if (asChild && child) {
    return React.cloneElement(child, { ...props, onClick: (e) => { setOpen((o) => !o); child.props.onClick?.(e); } });
  }
  return <button ref={ref} onClick={() => setOpen((o) => !o)} {...props}>{children}</button>;
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

const DropdownMenuContent = React.forwardRef(({ className, align = "start", children, ...props }, ref) => {
  const { open } = React.useContext(DropdownMenuContext);
  if (!open) return null;
  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 mt-2 min-w-[10rem] rounded-lg border border-border bg-popover p-1 shadow-md animate-in fade-in-0 zoom-in-95",
        align === "end" ? "right-0" : "left-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuItem = React.forwardRef(({ className, asChild, children, onClick, ...props }, ref) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  const handleClick = (e) => { onClick?.(e); setOpen(false); };
  const child = asChild ? React.Children.only(children) : null;
  if (asChild && child) {
    return React.cloneElement(child, {
      ref,
      className: cn("flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none hover:bg-accent transition-colors", child.props.className),
      onClick: (e) => { handleClick(e); child.props.onClick?.(e); },
      ...props,
    });
  }
  return (
    <div
      ref={ref}
      role="menuitem"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => e.key === "Enter" && handleClick(e)}
      className={cn("flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none hover:bg-accent transition-colors", className)}
      {...props}
    >
      {children}
    </div>
  );
});
DropdownMenuItem.displayName = "DropdownMenuItem";

const DropdownMenuSeparator = ({ className, ...props }) => (
  <div className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
);

const DropdownMenuLabel = ({ className, ...props }) => (
  <div className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)} {...props} />
);

export {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel,
};
