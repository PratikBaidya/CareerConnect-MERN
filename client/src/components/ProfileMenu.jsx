import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLogoutUser } from "../api/authServices";
import useAuthStore from "../zustand/useAuth";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { User, LayoutGrid, LogOut, Briefcase } from "lucide-react";

const ProfileMenu = () => {
  const { clearUser, user } = useAuthStore();
  const { mutate } = useLogoutUser();

  const handleLogout = () => {
    mutate(null, {
      onSuccess: () => { toast.success("Logged out successfully"); clearUser(); },
      onError: () => { clearUser(); },
    });
  };

  const initials = user ? `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`.toUpperCase() : "U";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src={user?.profile_picture} alt={user?.username} />
          <AvatarFallback className="bg-primary text-primary-foreground font-semibold">{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5 text-sm font-medium">{user?.first_name} {user?.last_name}</div>
        <div className="px-2 pb-1 text-xs text-muted-foreground">{user?.email}</div>
        <div className="border-t border-border my-1" />

        {user?.role === "admin" && (
          <DropdownMenuItem asChild>
            <Link to="/dashboard/main" className="flex items-center gap-2">
              <LayoutGrid className="size-4" /> Dashboard
            </Link>
          </DropdownMenuItem>
        )}
        {user?.user_type === "seeker" && (
          <>
            <DropdownMenuItem asChild>
              <Link to="/seeker/dashboard" className="flex items-center gap-2">
                <User className="size-4" /> My Dashboard
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/seeker/profile" className="flex items-center gap-2">
                <User className="size-4" /> Profile
              </Link>
            </DropdownMenuItem>
          </>
        )}
        {user?.user_type === "employer" && (
          <>
            <DropdownMenuItem asChild>
              <Link to="/employer/dashboard" className="flex items-center gap-2">
                <Briefcase className="size-4" /> My Dashboard
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/employer/profile" className="flex items-center gap-2">
                <User className="size-4" /> Profile
              </Link>
            </DropdownMenuItem>
          </>
        )}
        <div className="border-t border-border my-1" />
        <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-destructive">
          <LogOut className="size-4" /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileMenu;
