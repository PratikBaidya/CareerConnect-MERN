import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Separator } from "@/components/ui/seperator";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useProfile, useUpdateProfile } from "../../api/profileServices";
import { seekerProfileValidationSchema } from "../validation/validation";
import toast from "react-hot-toast";

const SeekerProfilePage = () => {
  const { data, isPending: loading } = useProfile();
  const { mutate, isPending } = useUpdateProfile();
  const profile = data?.profile;
  const [picturePreview, setPicturePreview] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(seekerProfileValidationSchema),
  });

  useEffect(() => { if (profile) reset(profile); }, [profile, reset]);

  // Build a live preview URL the moment a new file is picked
  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setPicturePreview(URL.createObjectURL(file));
  };

  const onSubmit = (data) => {
    const payload = { ...data };
    if (data.profile_picture?.[0]) payload.profile_picture = data.profile_picture[0];
    else delete payload.profile_picture;
    if (data.resume?.[0]) payload.resume = data.resume[0];
    else delete payload.resume;

    mutate(payload, {
      onSuccess: () => { toast.success("Profile updated!"); setPicturePreview(null); },
      onError: (e) => toast.error(e.response?.data?.message || "Failed to update"),
    });
  };

  const displayedPicture = picturePreview || profile?.profile_picture;

  return (
    <MaxWidthContainer className="py-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-border">
          {displayedPicture
            ? <img src={displayedPicture} alt="avatar" className="size-full object-cover" />
            : <User className="size-7 text-primary" />}
        </div>
        <div>
          <h1 className="text-xl font-bold">{profile?.first_name} {profile?.last_name}</h1>
          <p className="text-muted-foreground text-sm">Job Seeker Profile</p>
        </div>
      </div>

      {loading ? <div className="text-center py-10 text-muted-foreground">Loading…</div> : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold">Personal Information</h2>
            <Separator />

            {/* Profile picture uploader with live preview */}
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-full bg-muted flex items-center justify-center overflow-hidden border border-border shrink-0">
                {displayedPicture
                  ? <img src={displayedPicture} alt="preview" className="size-full object-cover" />
                  : <User className="size-6 text-muted-foreground" />}
              </div>
              <div className="space-y-1.5 flex-1">
                <Label>Profile Picture</Label>
                <Input
                  {...register("profile_picture", { onChange: handlePictureChange })}
                  type="file"
                  accept="image/*"
                />
                <p className="text-xs text-muted-foreground">JPG, PNG or WEBP. Square images look best.</p>
              </div>
            </div>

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
            <div className="space-y-2">
              <Label>Bio</Label>
              <textarea {...register("bio")} rows={3} placeholder="Brief introduction about yourself…"
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none" />
            </div>
          </div>

          <div className="border border-border rounded-xl p-5 space-y-4">
            <h2 className="font-semibold">Professional Details</h2>
            <Separator />
            <div className="space-y-2">
              <Label>Skills (comma-separated)</Label>
              <Input {...register("skills")} placeholder="React, Node.js, Python…" error={errors?.skills?.message} />
            </div>
            <div className="space-y-2">
              <Label>Years of Experience</Label>
              <Input {...register("experience_years")} type="number" min="0" max="60" placeholder="3" error={errors?.experience_years?.message} />
            </div>
            <div className="space-y-2">
              <Label>Education</Label>
              <Input {...register("education")} placeholder="B.Sc. Computer Science, MIT" error={errors?.education?.message} />
            </div>
            <div className="space-y-2">
              <Label>Resume (PDF)</Label>
              <Input {...register("resume")} type="file" accept=".pdf,.doc,.docx" />
              {profile?.resume && <p className="text-xs text-muted-foreground">Current: <a href={profile.resume} target="_blank" rel="noreferrer" className="text-primary hover:underline">View resume</a></p>}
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

export default SeekerProfilePage;
