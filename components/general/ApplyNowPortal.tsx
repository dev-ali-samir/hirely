"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Copy, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ApplyNowPortalProps {
  companyEmail: string;
  jobTitle: string;
  companyName: string;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  return (
    <button
      onClick={handleCopy}
      className="text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
      aria-label={`Copy ${label}`}
    >
      <Copy className="size-4" />
    </button>
  );
}

export function ApplyNowPortal({
  companyEmail,
  jobTitle,
  companyName,
}: ApplyNowPortalProps) {
  const [open, setOpen] = useState(false);

  const subject = `Application for ${jobTitle} position`;
  const body = `Dear ${companyName} Hiring Team,

I am writing to express my interest in the ${jobTitle} position at ${companyName}. I found this opportunity on Hirely and believe my skills and experience make me a strong candidate.

[Introduce yourself and highlight your relevant experience here]

I have attached my resume for your review and would welcome the opportunity to discuss how I can contribute to your team.

Thank you for your time and consideration.

Best regards,
[Your Name]`;

  return (
    <>
      <Button className="w-full" onClick={() => setOpen(true)}>
        Apply now
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Apply for {jobTitle}</DialogTitle>
          </DialogHeader>

          <div className="space-y-5 mt-2">
            {/* Company Email */}
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-muted-foreground">
                Company Email
              </p>
              <div className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 bg-muted/40">
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="size-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm truncate">{companyEmail}</span>
                </div>
                <CopyButton text={companyEmail} label="email" />
              </div>
            </div>

            {/* Mail Subject */}
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-muted-foreground">
                Mail Subject
              </p>
              <div className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 bg-muted/40">
                <span className="text-sm truncate">{subject}</span>
                <CopyButton text={subject} label="subject" />
              </div>
            </div>

            {/* Mail Body */}
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-muted-foreground">
                Mail Body
              </p>
              <div className="relative rounded-md border bg-muted/40">
                <pre className="text-sm whitespace-pre-wrap p-3 pr-10 font-sans leading-relaxed max-h-52 overflow-y-auto">
                  {body}
                </pre>
                <div className="absolute top-2 right-2">
                  <CopyButton text={body} label="mail body" />
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Please let{" "}
              <span className="font-semibold text-primary">{companyName}</span>{" "}
              know you found this job on{" "}
              <span className="font-semibold text-primary">Hirely</span>. This
              helps us grow!
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
