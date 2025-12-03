import { format } from "date-fns";
import { Check, AlertCircle } from "lucide-react";
import { CampaignData } from "@/pages/brand/CreateCampaign";

interface StepReviewProps {
  data: CampaignData;
}

const StepReview = ({ data }: StepReviewProps) => {
  const isComplete = data.title && data.description && data.platforms.length > 0 && data.startDate && data.endDate;

  const getRewardSummary = () => {
    switch (data.rewardType) {
      case "fixed":
        return `$${data.fixedReward} per approved clip`;
      case "contest":
        return data.contestPrizes.map((p) => `${p.place === 1 ? "🥇" : p.place === 2 ? "🥈" : p.place === 3 ? "🥉" : `${p.place}th`} $${p.amount}`).join(", ");
      case "viral":
        return data.viralBonus.map((b) => `$${b.bonus} at ${b.threshold.toLocaleString()} views`).join(", ");
      default:
        return "";
    }
  };

  const platformNames: Record<string, string> = {
    tiktok: "TikTok",
    instagram: "Instagram Reels",
    youtube: "YouTube Shorts",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-foreground mb-2">Review Campaign</h2>
        <p className="text-muted-foreground">Check your campaign details before launching</p>
      </div>

      {!isComplete && (
        <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
          <AlertCircle className="w-5 h-5 text-destructive" />
          <p className="text-sm text-destructive">Please complete all required fields before launching</p>
        </div>
      )}

      {/* Basic Info */}
      <div className="p-4 bg-muted rounded-lg space-y-3">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          {data.title ? <Check className="w-4 h-4 text-accent" /> : <AlertCircle className="w-4 h-4 text-destructive" />}
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Title:</span>
            <p className="text-foreground">{data.title || "Not set"}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Goal:</span>
            <p className="text-foreground">{data.goal || "Not set"}</p>
          </div>
          <div className="md:col-span-2">
            <span className="text-muted-foreground">Description:</span>
            <p className="text-foreground">{data.description || "Not set"}</p>
          </div>
        </div>
      </div>

      {/* Rewards */}
      <div className="p-4 bg-muted rounded-lg space-y-3">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Check className="w-4 h-4 text-accent" />
          Reward Structure
        </h3>
        <div className="text-sm">
          <span className="text-muted-foreground">Type:</span>
          <p className="text-foreground capitalize">{data.rewardType.replace("_", " ")}</p>
          <span className="text-muted-foreground">Rewards:</span>
          <p className="text-foreground">{getRewardSummary()}</p>
        </div>
      </div>

      {/* Requirements */}
      <div className="p-4 bg-muted rounded-lg space-y-3">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Check className="w-4 h-4 text-accent" />
          Requirements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Video Length:</span>
            <p className="text-foreground">{data.minLength}s - {data.maxLength}s</p>
          </div>
          <div>
            <span className="text-muted-foreground">Max Submissions:</span>
            <p className="text-foreground">{data.submissionLimit}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Hashtags:</span>
            <p className="text-foreground">{data.hashtags.length > 0 ? data.hashtags.map((h) => `#${h}`).join(", ") : "None required"}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Mentions:</span>
            <p className="text-foreground">{data.mentions.length > 0 ? data.mentions.map((m) => `@${m}`).join(", ") : "None required"}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Music:</span>
            <p className="text-foreground capitalize">{data.musicRestriction === "specific" ? data.specificMusic : data.musicRestriction.replace("_", " ")}</p>
          </div>
        </div>
      </div>

      {/* Platforms & Duration */}
      <div className="p-4 bg-muted rounded-lg space-y-3">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          {data.platforms.length > 0 && data.startDate && data.endDate ? (
            <Check className="w-4 h-4 text-accent" />
          ) : (
            <AlertCircle className="w-4 h-4 text-destructive" />
          )}
          Platforms & Duration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Platforms:</span>
            <p className="text-foreground">{data.platforms.length > 0 ? data.platforms.map((p) => platformNames[p]).join(", ") : "Not selected"}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Duration:</span>
            <p className="text-foreground">
              {data.startDate && data.endDate
                ? `${format(data.startDate, "MMM d, yyyy")} - ${format(data.endDate, "MMM d, yyyy")}`
                : "Not set"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepReview;
