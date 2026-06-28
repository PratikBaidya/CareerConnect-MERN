import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Separator } from "@/components/ui/seperator";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useProfile, useUpdateProfile } from "../../api/profileServices";
import { employerProfileValidationSchema } from "../validation/validation";
import toast from "react-hot-toast";

const EmployerProfilePage = () => {
  const { data, isPending: loading } = useProfile();
  const { mutate, isPending } = useUpdateProfile();
  const profile = data?.profile;

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(employerProfileValidationSchema),
  });

  useEffect(() => { if (profile) reset(profile); }, [profile, reset]);

  const onSubmit = (data) => {
    const payload = { ...data };
    if (data.profile_picture?.[0]) payload.profile_picture = data.profile_picture[0];
    else delete payload.profile_picture;
    if (data.company_logo?.[0]) payload.company_logo = data.company_logo[0];
    else delete payload.company_logo;

    mutate(payload, {
      onSuccess: () => toast.success("Profile updated!"),
      onError: (e) => toast.error(e.response?.data?.message || "Failed to update"),
    });
  };

  return (
    <MaxWidthContainer className="py-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="size-16 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden border border-border">
          {profile?.company_logo
            ? <img src={profile.company_logo} alt="logo" className="size-full object-cover" />
            : <Building2 className="size-7 text-primary" />}
        </div>
        <div>
          <h1 className="text-xl font-bold">{profile?.company_name || `${profile?.first_name} ${profile?.last_name}`}</h1>
          <p className="text-muted-foreground text-sm">Employer Profile</p>
        </div>
      </div>

      {loading ? <div className="text-center py-10 text-muted-foreground">Loading…</div> : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold">Contact Information</h2>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>First Name</Label><Input value={profile?.first_name || ""} disabled /></div>
              <div className="space-y-2"><Label>Last Name</Label><Input value={profile?.last_name || ""} disabled /></div>
            </div>
            <div className="space-y-2"><Label>Email</Label><Input value={profile?.email || ""} disabled /></div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input {...register("phone")} placeholder="+1 234 567 8900" error={errors?.phone?.message} />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input {...register("location")} placeholder="City, Country" error={errors?.location?.message} />
            </div>
          </div>

          <div className="border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold">Company Information</h2>
            <Separator />
            <div className="space-y-2">
              <Label>Company Name *</Label>
              <Input {...register("company_name")} placeholder="Acme Corp" error={errors?.company_name?.message} />
            </div>
            <div className="space-y-2">
              <Label>Company Website</Label>
              <Input {...register("company_website")} type="url" placeholder="https://acme.com" error={errors?.company_website?.message} />
            </div>
            <div className="space-y-2">
              <Label>Company Description</Label>
              <textarea {...register("company_description")} rows={4} placeholder="Tell candidates about your company…"
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none" />
            </div>
            <div className="space-y-2">
              <Label>Company Logo</Label>
              <Input {...register("company_logo")} type="file" accept="image/*" />
              {profile?.company_logo && <img src={profile.company_logo} alt="logo" className="mt-1 h-12 w-auto rounded" />}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <><Spinner /> Saving…</> : "Save Profile"}
          </Button>
        </form>
      )}
    </MaxWidthContainer>
  );
};

export default EmployerProfilePage;
