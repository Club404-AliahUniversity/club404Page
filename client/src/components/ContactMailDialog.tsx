import { Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ContactForm from "@/components/ContactForm";

interface ContactMailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ContactMailDialog({
  open,
  onOpenChange,
}: ContactMailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto border-4 border-foreground bg-card p-6">
        <DialogHeader>
          <DialogTitle className="font-display font-bold text-2xl text-foreground flex items-center gap-2">
            <Mail className="w-5 h-5 text-electric" />
            Mail <span className="text-electric">Club 404 AU</span>
          </DialogTitle>
          <DialogDescription className="font-mono text-xs text-muted-foreground">
            Send your details, feedback, or questions directly to our club
            inbox.
          </DialogDescription>
        </DialogHeader>

        <div className="terminal-block text-left text-xs py-2.5 px-3">
          <span className="text-neon-green">~/club404-au/mail$</span>{" "}
          <span className="text-foreground">compose --to club</span>
        </div>

        <ContactForm compact />
      </DialogContent>
    </Dialog>
  );
}
