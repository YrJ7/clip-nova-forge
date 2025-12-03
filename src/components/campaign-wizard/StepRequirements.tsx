import { useState } from "react";
import { Hash, AtSign, Music, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { CampaignData } from "@/pages/brand/CreateCampaign";

interface StepRequirementsProps {
  data: CampaignData;
  updateData: (updates: Partial<CampaignData>) => void;
}

const musicOptions = [
  { id: "any", label: "Any Music", description: "Creators can use any audio" },
  { id: "specific", label: "Specific Track", description: "Must use a specific sound" },
  { id: "none", label: "No Music", description: "Original audio only" },
];

const StepRequirements = ({ data, updateData }: StepRequirementsProps) => {
  const [hashtagInput, setHashtagInput] = useState("");
  const [mentionInput, setMentionInput] = useState("");

  const addHashtag = () => {
    if (hashtagInput.trim() && !data.hashtags.includes(hashtagInput.trim())) {
      const tag = hashtagInput.trim().replace(/^#/, "");
      updateData({ hashtags: [...data.hashtags, tag] });
      setHashtagInput("");
    }
  };

  const removeHashtag = (tag: string) => {
    updateData({ hashtags: data.hashtags.filter((t) => t !== tag) });
  };

  const addMention = () => {
    if (mentionInput.trim() && !data.mentions.includes(mentionInput.trim())) {
      const mention = mentionInput.trim().replace(/^@/, "");
      updateData({ mentions: [...data.mentions, mention] });
      setMentionInput("");
    }
  };

  const removeMention = (mention: string) => {
    updateData({ mentions: data.mentions.filter((m) => m !== mention) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-foreground mb-2">Submission Requirements</h2>
        <p className="text-muted-foreground">Set rules creators must follow</p>
      </div>

      {/* Video Length */}
      <div className="space-y-4">
        <Label>Video Length (seconds)</Label>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground w-12">Min: {data.minLength}s</span>
          <Slider
            value={[data.minLength, data.maxLength]}
            onValueChange={([min, max]) => updateData({ minLength: min, maxLength: max })}
            min={5}
            max={180}
            step={5}
            className="flex-1"
          />
          <span className="text-sm text-muted-foreground w-12">Max: {data.maxLength}s</span>
        </div>
      </div>

      {/* Required Hashtags */}
      <div className="space-y-3">
        <Label>Required Hashtags</Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Add hashtag"
              value={hashtagInput}
              onChange={(e) => setHashtagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addHashtag())}
              className="pl-10 bg-muted border-border"
            />
          </div>
          <button
            onClick={addHashtag}
            className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
          >
            Add
          </button>
        </div>
        {data.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.hashtags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1 pr-1">
                #{tag}
                <button
                  onClick={() => removeHashtag(tag)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Required Mentions */}
      <div className="space-y-3">
        <Label>Required Mentions</Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Add mention"
              value={mentionInput}
              onChange={(e) => setMentionInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMention())}
              className="pl-10 bg-muted border-border"
            />
          </div>
          <button
            onClick={addMention}
            className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
          >
            Add
          </button>
        </div>
        {data.mentions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.mentions.map((mention) => (
              <Badge key={mention} variant="secondary" className="gap-1 pr-1">
                @{mention}
                <button
                  onClick={() => removeMention(mention)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Music Restriction */}
      <div className="space-y-3">
        <Label>Music Restriction</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {musicOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => updateData({ musicRestriction: option.id as CampaignData["musicRestriction"] })}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                data.musicRestriction === option.id
                  ? "border-accent bg-accent/10"
                  : "border-border bg-muted hover:border-accent/50"
              }`}
            >
              <Music className={`w-5 h-5 mb-1 ${data.musicRestriction === option.id ? "text-accent" : "text-muted-foreground"}`} />
              <h4 className="font-medium text-foreground text-sm">{option.label}</h4>
              <p className="text-xs text-muted-foreground">{option.description}</p>
            </button>
          ))}
        </div>

        {data.musicRestriction === "specific" && (
          <Input
            placeholder="Enter specific track URL or name"
            value={data.specificMusic}
            onChange={(e) => updateData({ specificMusic: e.target.value })}
            className="bg-muted border-border mt-2"
          />
        )}
      </div>

      {/* Submission Limit */}
      <div className="space-y-2">
        <Label>Maximum Submissions</Label>
        <Input
          type="number"
          value={data.submissionLimit}
          onChange={(e) => updateData({ submissionLimit: Number(e.target.value) })}
          className="w-32 bg-muted border-border"
        />
        <p className="text-sm text-muted-foreground">Total number of submissions allowed for this campaign</p>
      </div>
    </div>
  );
};

export default StepRequirements;
