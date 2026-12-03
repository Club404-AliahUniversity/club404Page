import { useEffect, useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import {
  contactSchema,
  type ContactFormData,
  sendContactMail,
} from "@/lib/contact";

interface ContactFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

export default function ContactForm({
  onSuccess,
  compact = false,
}: ContactFormProps) {
  const formId = useId();
  const { profile } = useAuth();
  const { toast } = useToast();
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: profile?.full_name || "",
      email: profile?.email || "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    if (profile?.full_name && !dirtyFields.name) {
      setValue("name", profile.full_name);
    }
    if (profile?.email && !dirtyFields.email) {
      setValue("email", profile.email);
    }
  }, [profile?.full_name, profile?.email, dirtyFields.name, dirtyFields.email, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    try {
      await sendContactMail(data);
      setSubmitSuccess(true);
      reset({
        name: profile?.full_name || "",
        email: profile?.email || "",
        subject: "",
        message: "",
      });
      toast({
        title: "Message Sent!",
        description: "Your feedback has been delivered to Club 404 AU.",
      });
      onSuccess?.();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setSubmitError(msg);
      toast({
        title: "Failed to Send",
        description: msg,
        variant: "destructive",
      });
    }
  };

  if (submitSuccess) {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-neon-green/20 border-2 border-neon-green flex items-center justify-center transform rotate-45">
          <CheckCircle2 className="w-8 h-8 text-neon-green -rotate-45" />
        </div>
        <h4 className="font-display font-bold text-xl text-neon-green">
          Mail Delivered!
        </h4>
        <p className="font-mono text-sm text-muted-foreground max-w-md mx-auto">
          Thanks for reaching out. Our team at Club 404 AU has received your
          message and will reply to your email soon.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setSubmitSuccess(false)}
          className="font-mono font-bold uppercase tracking-wider border-2 border-foreground hover:bg-foreground hover:text-background"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={compact ? "space-y-3 text-left" : "space-y-4 text-left"}
      noValidate
    >
      {submitError && (
        <div className="flex items-start gap-2 border-2 border-destructive bg-destructive/10 p-3 font-mono text-xs text-destructive">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
          >
            Name *
          </label>
          <Input
            id={`${formId}-name`}
            {...register("name")}
            placeholder="Your full name"
            className="border-2 border-foreground/30 focus-visible:border-electric focus-visible:ring-0 font-mono"
          />
          {errors.name && (
            <p className="text-destructive text-xs font-mono mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
          >
            Email *
          </label>
          <Input
            id={`${formId}-email`}
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="border-2 border-foreground/30 focus-visible:border-electric focus-visible:ring-0 font-mono"
          />
          {errors.email && (
            <p className="text-destructive text-xs font-mono mt-1">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-subject`}
          className="block font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
        >
          Subject *
        </label>
        <Input
          id={`${formId}-subject`}
          {...register("subject")}
          placeholder="Feedback, collaboration, or question..."
          className="border-2 border-foreground/30 focus-visible:border-electric focus-visible:ring-0 font-mono"
        />
        {errors.subject && (
          <p className="text-destructive text-xs font-mono mt-1">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
        >
          Message *
        </label>
        <Textarea
          id={`${formId}-message`}
          {...register("message")}
          rows={compact ? 4 : 5}
          placeholder="Share your feedback, details, or inquiry for Club 404 AU..."
          className="border-2 border-foreground/30 focus-visible:border-electric focus-visible:ring-0 font-mono resize-none"
        />
        {errors.message && (
          <p className="text-destructive text-xs font-mono mt-1">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="btn-brutal w-full flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send to Club Mail
          </>
        )}
      </Button>
    </form>
  );
}
