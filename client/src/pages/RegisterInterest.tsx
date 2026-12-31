import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@shared/siteConfig";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";

type PublicSiteConfig = {
  programme: typeof siteConfig.programme;
  interestFormFields: typeof siteConfig.interestFormFields;
  interestRegistrationOpen: boolean;
  interestRegistrationClosingDate: string | null;
};

type FormState = Record<string, string>;

export default function RegisterInterest() {
  const [form, setForm] = useState<FormState>({});
  const [submitted, setSubmitted] = useState(false);

  const { data: publicConfig, isLoading } = useQuery<PublicSiteConfig>({
    queryKey: ["/api/public/site-config"],
  });

  const fields = publicConfig?.interestFormFields ?? siteConfig.interestFormFields;
  const programme = publicConfig?.programme ?? siteConfig.programme;
  const registrationOpen = publicConfig?.interestRegistrationOpen ?? true;

  const mutation = useMutation({
    mutationFn: async (body: FormState) => {
      const res = await apiRequest("POST", "/api/interest-registrations", body);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/interest-registrations"] });
    },
  });

  const closingLabel = useMemo(() => {
    const d = publicConfig?.interestRegistrationClosingDate;
    if (!d) return null;
    const parsed = new Date(`${d}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }, [publicConfig?.interestRegistrationClosingDate]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(form);
  };

  return (
    <div className="flex flex-col min-h-screen pt-20">
      <SEO
        title="Register your interest"
        description={`Register your interest in the ${programme.cohortDatesLabel} Women Leading Change cohort (${programme.weeks} weeks, ${programme.places} places).`}
        path="/register-interest"
      />
      <main className="flex-grow bg-slate-50 py-12 sm:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-3">Register your interest</h1>
            <p className="text-slate-600 mb-2">
              January 2027 cohort: {programme.cohortDatesLabel}, {programme.weeks} weeks, {programme.places} places.
              Open to women {programme.eligibilityAgeText} in the local area.
            </p>
            {closingLabel && registrationOpen && (
              <p className="text-sm text-slate-500 mb-6">Expressions of interest close on {closingLabel}.</p>
            )}

            <Card className="p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm bg-white">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : submitted ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">Thank you</h2>
                  <p className="text-slate-600">We have received your details and will be in touch about the next steps.</p>
                </div>
              ) : !registrationOpen ? (
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">Registration closed</h2>
                  <p className="text-slate-600">
                    Expressions of interest for this cohort are now closed. Please contact{" "}
                    <a href="mailto:info@saathihouse.org" className="text-primary font-medium hover:underline">
                      info@saathihouse.org
                    </a>{" "}
                    for updates.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  {fields.map((field) => {
                    const id = field.name;
                    const value = form[id] ?? "";
                    const common = {
                      id,
                      required: field.required,
                      value,
                      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                        setForm((prev) => ({ ...prev, [id]: e.target.value })),
                      "data-testid": `interest-${id}`,
                    };
                    return (
                      <div key={id}>
                        <Label htmlFor={id} className="text-slate-700">
                          {field.label}
                        </Label>
                        {field.type === "textarea" ? (
                          <Textarea className="mt-1.5 min-h-[120px]" {...common} />
                        ) : (
                          <Input className="mt-1.5" type={field.type} {...common} />
                        )}
                      </div>
                    );
                  })}
                  {mutation.isError && (
                    <p className="text-sm text-red-600">{(mutation.error as Error).message || "Something went wrong. Please try again."}</p>
                  )}
                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full rounded-full h-12 bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white"
                    data-testid="button-submit-interest"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}