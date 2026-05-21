import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, ClipboardList, Users, Target, Lightbulb, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/SEO";

const formSchema = z.object({
  facilitatorName: z.string().min(1, "Facilitator name is required"),
  sessionTopic: z.string().min(1, "Session topic is required"),
  sessionDate: z.string().min(1, "Session date is required"),
  location: z.string().min(1, "Location is required"),
  sessionDuration: z.string().min(1, "Session duration is required"),
  numberOfParticipants: z.string().min(1, "Number of participants is required"),
  objectivesAchieved: z.string().min(1, "Please select an option"),
  objectivesComments: z.string().optional(),
  participantEngagement: z.string().min(1, "Please select an option"),
  engagementContribution: z.string().optional(),
  groupDynamicsComments: z.string().optional(),
  contentRelevance: z.string().min(1, "Please select an option"),
  timeManagement: z.string().min(1, "Please select an option"),
  learningOutcomes: z.string().optional(),
  strongestLearningMoments: z.string().optional(),
  areasForImprovement: z.array(z.string()).optional(),
  participantProgression: z.string().min(1, "Please select an option"),
  progressionElaboration: z.string().optional(),
  recommendations: z.string().optional(),
  wouldDeliverAgain: z.string().min(1, "Please select an option"),
  oneWordDescription: z.string().optional(),
  additionalComments: z.string().optional(),
  overallRating: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const IMPROVEMENT_AREAS = ["Content", "Structure", "Preparation", "Logistics", "Facilitation"];

function RadioGroup({
  name,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            data-testid={`radio-${name}-${opt.toLowerCase().replace(/\s+/g, "-")}`}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              value === opt
                ? "bg-[#457B9D] text-white border-[#457B9D] shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:border-[#457B9D]/50 hover:text-[#457B9D]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function FacilitatorFeedbackForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      facilitatorName: "",
      sessionTopic: "",
      sessionDate: "",
      location: "",
      sessionDuration: "",
      numberOfParticipants: "",
      objectivesAchieved: "",
      participantEngagement: "",
      contentRelevance: "",
      timeManagement: "",
      participantProgression: "",
      wouldDeliverAgain: "",
      areasForImprovement: [],
    },
  });

  const watchedValues = watch();

  const toggleArea = (area: string) => {
    const updated = selectedAreas.includes(area)
      ? selectedAreas.filter((a) => a !== area)
      : [...selectedAreas, area];
    setSelectedAreas(updated);
    setValue("areasForImprovement", updated);
  };

  const submitMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      const { facilitatorName, sessionTopic, sessionDate, location, sessionDuration, numberOfParticipants, overallRating, ...rest } = data;
      const res = await apiRequest("POST", "/api/facilitator-feedback-forms", {
        facilitatorName,
        sessionTopic,
        sessionDate,
        location,
        sessionDuration,
        numberOfParticipants,
        formData: {
          ...rest,
          areasForImprovement: selectedAreas,
          overallRating: overallRating ? parseInt(overallRating, 10) : null,
        },
      });
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-[#A8DADC]/10 flex items-center justify-center px-4">
        <SEO
          title="Facilitator Feedback - Women Leading Change"
          description="Submit your facilitator feedback for the Women Leading Change programme."
          path="/facilitator-feedback"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-3">Thank you!</h1>
          <p className="text-slate-600 mb-2 text-lg">Your feedback has been submitted successfully.</p>
          <p className="text-slate-500 text-sm">
            Your reflections help us continuously improve the Women Leading Change programme.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-[#A8DADC]/10">
      <SEO
        title="Facilitator Feedback - Women Leading Change"
        description="Submit your facilitator feedback for the Women Leading Change programme."
        path="/facilitator-feedback"
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
      >
        <motion.div variants={sectionVariants} className="text-center mb-10">
          <span className="inline-block py-2 px-5 rounded-full bg-[#457B9D] text-white text-xs font-bold mb-4 tracking-wider">
            QUALITY ASSURANCE
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-3">
            Facilitator Feedback
          </h1>
          <p className="text-[#457B9D] font-semibold text-lg mb-2">January – June 2026 Cohort</p>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            This form supports quality assurance, reflective practice, and continuous programme improvement.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit((data) => submitMutation.mutate(data))} className="space-y-6">

          {/* Section 1 */}
          <motion.div variants={sectionVariants}>
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#457B9D] to-[#3a6a89] text-white p-5">
                <CardTitle className="flex items-center gap-2 text-white text-lg">
                  <ClipboardList className="h-5 w-5" />
                  Section 1: Session Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="facilitatorName">Facilitator Name <span className="text-red-400">*</span></Label>
                    <Input
                      id="facilitatorName"
                      {...register("facilitatorName")}
                      placeholder="Your full name"
                      data-testid="input-facilitator-name"
                    />
                    {errors.facilitatorName && <p className="text-red-500 text-xs">{errors.facilitatorName.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sessionTopic">Session Topic Delivered <span className="text-red-400">*</span></Label>
                    <Input
                      id="sessionTopic"
                      {...register("sessionTopic")}
                      placeholder="e.g. Week 5 – Advocacy"
                      data-testid="input-session-topic"
                    />
                    {errors.sessionTopic && <p className="text-red-500 text-xs">{errors.sessionTopic.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sessionDate">Session Date <span className="text-red-400">*</span></Label>
                    <Input
                      id="sessionDate"
                      type="date"
                      {...register("sessionDate")}
                      data-testid="input-session-date"
                    />
                    {errors.sessionDate && <p className="text-red-500 text-xs">{errors.sessionDate.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="location">Location <span className="text-red-400">*</span></Label>
                    <Input
                      id="location"
                      {...register("location")}
                      placeholder="In-person / Online / Hybrid"
                      data-testid="input-location"
                    />
                    {errors.location && <p className="text-red-500 text-xs">{errors.location.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sessionDuration">Session Duration <span className="text-red-400">*</span></Label>
                    <Input
                      id="sessionDuration"
                      {...register("sessionDuration")}
                      placeholder="e.g. 3 hours"
                      data-testid="input-session-duration"
                    />
                    {errors.sessionDuration && <p className="text-red-500 text-xs">{errors.sessionDuration.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="numberOfParticipants">Number of Participants Present <span className="text-red-400">*</span></Label>
                    <Input
                      id="numberOfParticipants"
                      {...register("numberOfParticipants")}
                      placeholder="e.g. 12"
                      data-testid="input-number-of-participants"
                    />
                    {errors.numberOfParticipants && <p className="text-red-500 text-xs">{errors.numberOfParticipants.message}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section 2 */}
          <motion.div variants={sectionVariants}>
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#A8DADC] to-[#8dcbce] p-5">
                <CardTitle className="flex items-center gap-2 text-slate-800 text-lg">
                  <Target className="h-5 w-5 text-[#457B9D]" />
                  Section 2: Session Delivery Reflection
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    1. Were the session objectives clearly defined and achieved? <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="objectives"
                    options={["Fully", "Mostly", "Partially", "Not achieved"]}
                    value={watchedValues.objectivesAchieved}
                    onChange={(v) => setValue("objectivesAchieved", v)}
                    error={errors.objectivesAchieved?.message}
                  />
                  <Textarea
                    {...register("objectivesComments")}
                    placeholder="Comments (optional)..."
                    className="mt-2 resize-none"
                    rows={2}
                    data-testid="textarea-objectives-comments"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    2. Rate participant engagement. <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="engagement"
                    options={["Excellent", "Good", "Moderate", "Low"]}
                    value={watchedValues.participantEngagement}
                    onChange={(v) => setValue("participantEngagement", v)}
                    error={errors.participantEngagement?.message}
                  />
                  <Input
                    {...register("engagementContribution")}
                    placeholder="What contributed to this level of engagement?"
                    className="mt-2"
                    data-testid="input-engagement-contribution"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    3. Participation & Group Dynamics – Comments:
                  </Label>
                  <Textarea
                    {...register("groupDynamicsComments")}
                    placeholder="Describe group dynamics, participation levels, any notable interactions..."
                    className="resize-none"
                    rows={3}
                    data-testid="textarea-group-dynamics"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    4. Content Relevance to programme goals. <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="relevance"
                    options={["Highly relevant", "Relevant", "Somewhat relevant", "Needs alignment"]}
                    value={watchedValues.contentRelevance}
                    onChange={(v) => setValue("contentRelevance", v)}
                    error={errors.contentRelevance?.message}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    5. Time Management – Was the session completed within allocated time? <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="timeManagement"
                    options={["Yes", "No"]}
                    value={watchedValues.timeManagement}
                    onChange={(v) => setValue("timeManagement", v)}
                    error={errors.timeManagement?.message}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section 3 */}
          <motion.div variants={sectionVariants}>
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#E6A697]/60 to-[#e8b8ac]/60 p-5">
                <CardTitle className="flex items-center gap-2 text-slate-800 text-lg">
                  <Lightbulb className="h-5 w-5 text-[#c4756a]" />
                  Section 3: Impact & Outcomes
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    6. Observable evidence of learning outcomes:
                  </Label>
                  <Textarea
                    {...register("learningOutcomes")}
                    placeholder="Describe what you observed that indicated participants were learning..."
                    className="resize-none"
                    rows={3}
                    data-testid="textarea-learning-outcomes"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    7. Strongest learning moments:
                  </Label>
                  <Textarea
                    {...register("strongestLearningMoments")}
                    placeholder="What were the key moments where learning was most visible?"
                    className="resize-none"
                    rows={3}
                    data-testid="textarea-strongest-moments"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    8. Areas for improvement:
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {IMPROVEMENT_AREAS.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleArea(area)}
                        data-testid={`checkbox-area-${area.toLowerCase()}`}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                          selectedAreas.includes(area)
                            ? "bg-[#E6A697] text-white border-[#E6A697] shadow-md"
                            : "bg-white text-slate-600 border-slate-200 hover:border-[#E6A697]/50 hover:text-[#c4756a]"
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section 4 */}
          <motion.div variants={sectionVariants}>
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#457B9D]/20 to-[#A8DADC]/30 p-5">
                <CardTitle className="flex items-center gap-2 text-slate-800 text-lg">
                  <Users className="h-5 w-5 text-[#457B9D]" />
                  Section 4: Programme Development Insight
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    9. Participant progression in confidence and leadership capacity: <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="progression"
                    options={["Strongly progressing", "Progressing", "Slight progress", "Needs support"]}
                    value={watchedValues.participantProgression}
                    onChange={(v) => setValue("participantProgression", v)}
                    error={errors.participantProgression?.message}
                  />
                  <Textarea
                    {...register("progressionElaboration")}
                    placeholder="Please elaborate on this assessment..."
                    className="mt-2 resize-none"
                    rows={2}
                    data-testid="textarea-progression"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    10. Recommendations for Programme Lead and Programme Manager:
                  </Label>
                  <Textarea
                    {...register("recommendations")}
                    placeholder="Any recommendations for improving the programme..."
                    className="resize-none"
                    rows={3}
                    data-testid="textarea-recommendations"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">
                    11. Would you deliver this session again? <span className="text-red-400">*</span>
                  </Label>
                  <RadioGroup
                    name="deliver"
                    options={["Yes", "With modifications", "No"]}
                    value={watchedValues.wouldDeliverAgain}
                    onChange={(v) => setValue("wouldDeliverAgain", v)}
                    error={errors.wouldDeliverAgain?.message}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section 5 */}
          <motion.div variants={sectionVariants}>
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#457B9D] to-[#3a6a89] text-white p-5">
                <CardTitle className="flex items-center gap-2 text-white text-lg">
                  <Star className="h-5 w-5" />
                  Section 5: Final Reflection
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="oneWordDescription">
                    12. One word to describe the session:
                  </Label>
                  <Input
                    id="oneWordDescription"
                    {...register("oneWordDescription")}
                    placeholder="e.g. Energising"
                    data-testid="input-one-word"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="additionalComments">
                    13. Additional comments:
                  </Label>
                  <Textarea
                    id="additionalComments"
                    {...register("additionalComments")}
                    placeholder="Any other reflections or observations..."
                    className="resize-none"
                    rows={3}
                    data-testid="textarea-additional"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="overallRating">
                    Optional: Overall session rating (1–10):
                  </Label>
                  <Input
                    id="overallRating"
                    type="number"
                    min={1}
                    max={10}
                    {...register("overallRating")}
                    placeholder="Enter a number from 1 to 10"
                    className="max-w-[200px]"
                    data-testid="input-overall-rating"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={sectionVariants} className="flex justify-center pb-8">
            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="bg-gradient-to-r from-[#457B9D] to-[#3a6a89] hover:from-[#3a6a89] hover:to-[#2f5870] text-white px-10 py-3 h-auto text-base font-semibold rounded-full shadow-lg"
              data-testid="button-submit-form"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Feedback"
              )}
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
