import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useMutation } from "@tanstack/react-query";
import apiRequest from "../../utils/apiRequest";
import { contactValidationSchema } from "../validation/validation";
import toast from "react-hot-toast";

const ContactPage = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(contactValidationSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => (await apiRequest.post("/contact", data)).data,
  });

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => { toast.success("Message sent! We'll be in touch soon."); reset(); },
      onError: () => toast.error("Failed to send. Please try again."),
    });
  };

  return (
    <MaxWidthContainer className="py-16 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-foreground mb-2">Contact Us</h1>
        <p className="text-muted-foreground">Have a question or feedback? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground">Get in Touch</h2>
          {[
            { icon: Mail, label: "Email", value: "hello@careerconnect.com" },
            { icon: Phone, label: "Phone", value: "+1 (800) 555-CAREER" },
            { icon: MapPin, label: "Address", value: "123 Hiring Lane, San Francisco, CA 94107" },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="border border-border rounded-xl p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input {...register("name")} placeholder="John Doe" error={errors?.name?.message} />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input {...register("email")} type="email" placeholder="john@example.com" error={errors?.email?.message} />
            </div>
            <div className="space-y-2">
              <Label>Subject *</Label>
              <Input {...register("subject")} placeholder="How can we help?" error={errors?.subject?.message} />
            </div>
            <div className="space-y-2">
              <Label>Message *</Label>
              <textarea {...register("message")} rows={5} placeholder="Tell us more…"
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none" />
              {errors?.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <><Spinner /> Sending…</> : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default ContactPage;
