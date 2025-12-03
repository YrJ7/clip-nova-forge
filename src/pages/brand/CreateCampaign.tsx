import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Save, Eye, Rocket, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import StepBasicInfo from "@/components/campaign-wizard/StepBasicInfo";
import StepRewards from "@/components/campaign-wizard/StepRewards";
import StepRequirements from "@/components/campaign-wizard/StepRequirements";
import StepPlatforms from "@/components/campaign-wizard/StepPlatforms";
import StepReview from "@/components/campaign-wizard/StepReview";

export interface CampaignData {
  // Basic Info
  title: string;
  description: string;
  goal: string;
  referenceVideos: string[];
  // Rewards
  rewardType: "fixed" | "contest" | "viral";
  fixedReward: number;
  contestPrizes: { place: number; amount: number }[];
  viralBonus: { threshold: number; bonus: number }[];
  // Requirements
  minLength: number;
  maxLength: number;
  hashtags: string[];
  mentions: string[];
  musicRestriction: "any" | "specific" | "none";
  specificMusic: string;
  submissionLimit: number;
  // Platforms & Duration
  platforms: string[];
  startDate: Date | undefined;
  endDate: Date | undefined;
}

const initialData: CampaignData = {
  title: "",
  description: "",
  goal: "",
  referenceVideos: [""],
  rewardType: "fixed",
  fixedReward: 50,
  contestPrizes: [
    { place: 1, amount: 500 },
    { place: 2, amount: 250 },
    { place: 3, amount: 100 },
  ],
  viralBonus: [{ threshold: 10000, bonus: 50 }],
  minLength: 15,
  maxLength: 60,
  hashtags: [],
  mentions: [],
  musicRestriction: "any",
  specificMusic: "",
  submissionLimit: 100,
  platforms: ["tiktok"],
  startDate: undefined,
  endDate: undefined,
};

const steps = [
  { id: 1, title: "Basic Info", description: "Campaign details" },
  { id: 2, title: "Rewards", description: "Payment structure" },
  { id: 3, title: "Requirements", description: "Submission rules" },
  { id: 4, title: "Platforms", description: "Duration & channels" },
  { id: 5, title: "Review", description: "Preview & launch" },
];

const CreateCampaign = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState<CampaignData>(initialData);
  const [saving, setSaving] = useState(false);
  const [launching, setLaunching] = useState(false);

  const updateData = (updates: Partial<CampaignData>) => {
    setCampaignData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const prepareCampaignPayload = (status: "draft" | "active") => {
    return {
      brand_id: user?.id,
      title: campaignData.title,
      description: campaignData.description,
      goal: campaignData.goal,
      reference_videos: campaignData.referenceVideos.filter(v => v.trim() !== ""),
      reward_type: campaignData.rewardType,
      fixed_reward: campaignData.fixedReward,
      contest_prizes: campaignData.contestPrizes,
      viral_bonus: campaignData.viralBonus,
      min_length: campaignData.minLength,
      max_length: campaignData.maxLength,
      hashtags: campaignData.hashtags,
      mentions: campaignData.mentions,
      music_restriction: campaignData.musicRestriction,
      specific_music: campaignData.specificMusic,
      submission_limit: campaignData.submissionLimit,
      platforms: campaignData.platforms,
      start_date: campaignData.startDate?.toISOString() || null,
      end_date: campaignData.endDate?.toISOString() || null,
      status: status,
    };
  };

  const saveDraft = async () => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to save campaigns",
        variant: "destructive",
      });
      return;
    }

    if (!campaignData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a campaign title before saving",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    const payload = prepareCampaignPayload("draft");

    const { error } = await supabase.from("campaigns").insert(payload);

    if (error) {
      console.error("Error saving draft:", error);
      toast({
        title: "Save failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Draft Saved",
        description: "Your campaign has been saved as a draft.",
      });
      navigate("/brand/campaigns");
    }
    setSaving(false);
  };

  const validateCampaign = () => {
    if (!campaignData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a campaign title",
        variant: "destructive",
      });
      return false;
    }
    if (!campaignData.description.trim()) {
      toast({
        title: "Description required",
        description: "Please add a campaign description",
        variant: "destructive",
      });
      return false;
    }
    if (campaignData.platforms.length === 0) {
      toast({
        title: "Platform required",
        description: "Please select at least one platform",
        variant: "destructive",
      });
      return false;
    }
    if (!campaignData.startDate || !campaignData.endDate) {
      toast({
        title: "Dates required",
        description: "Please set start and end dates",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const launchCampaign = async () => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to launch campaigns",
        variant: "destructive",
      });
      return;
    }

    if (!validateCampaign()) return;

    setLaunching(true);
    const payload = prepareCampaignPayload("active");

    const { error } = await supabase.from("campaigns").insert(payload);

    if (error) {
      console.error("Error launching campaign:", error);
      toast({
        title: "Launch failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Campaign Launched!",
        description: "Your campaign is now live and visible to creators.",
      });
      navigate("/brand/campaigns");
    }
    setLaunching(false);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepBasicInfo data={campaignData} updateData={updateData} />;
      case 2:
        return <StepRewards data={campaignData} updateData={updateData} />;
      case 3:
        return <StepRequirements data={campaignData} updateData={updateData} />;
      case 4:
        return <StepPlatforms data={campaignData} updateData={updateData} />;
      case 5:
        return <StepReview data={campaignData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 h-16 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between h-full px-6">
          <button
            onClick={() => navigate("/brand/campaigns")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Campaigns</span>
          </button>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={saveDraft} 
              className="gap-2"
              disabled={saving}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save Draft
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-8 px-6">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep >= step.id
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.id}
                  </div>
                  <span className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 sm:w-24 h-1 mx-2 rounded transition-all ${
                      currentStep > step.id ? "bg-accent" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">{renderStep()}</CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep === steps.length ? (
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </Button>
              <Button 
                variant="neon" 
                onClick={launchCampaign} 
                className="gap-2"
                disabled={launching}
              >
                {launching ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Rocket className="w-4 h-4" />
                )}
                {launching ? "Launching..." : "Launch Campaign"}
              </Button>
            </div>
          ) : (
            <Button variant="neon" onClick={nextStep} className="gap-2">
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
