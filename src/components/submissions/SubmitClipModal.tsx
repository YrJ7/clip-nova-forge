import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, Link, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Campaign {
  id: string;
  title: string;
  hashtags: string[];
  mentions: string[];
  min_length: number;
  max_length: number;
  platforms: string[];
}

interface SubmitClipModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  campaign: Campaign | null;
}

const platformPatterns: Record<string, RegExp> = {
  tiktok: /(?:tiktok\.com|vm\.tiktok\.com)/i,
  instagram: /(?:instagram\.com|instagr\.am)/i,
  youtube: /(?:youtube\.com\/shorts|youtu\.be)/i,
};

const platformIcons: Record<string, string> = {
  tiktok: "🎵",
  instagram: "📸",
  youtube: "▶️",
};

const SubmitClipModal = ({ open, onOpenChange, campaign }: SubmitClipModalProps) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [videoUrl, setVideoUrl] = useState("");
  const [description, setDescription] = useState("");
  const [detectedPlatform, setDetectedPlatform] = useState<string | null>(null);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  // Detect platform from URL
  useEffect(() => {
    if (!videoUrl) {
      setDetectedPlatform(null);
      setUrlError(null);
      return;
    }

    let detected: string | null = null;
    for (const [platform, pattern] of Object.entries(platformPatterns)) {
      if (pattern.test(videoUrl)) {
        detected = platform;
        break;
      }
    }

    setDetectedPlatform(detected);

    if (detected && campaign?.platforms && !campaign.platforms.includes(detected)) {
      setUrlError(`This campaign only accepts: ${campaign.platforms.join(", ")}`);
    } else if (!detected && videoUrl.length > 10) {
      setUrlError("Please enter a valid TikTok, Instagram, or YouTube Shorts URL");
    } else {
      setUrlError(null);
    }
  }, [videoUrl, campaign?.platforms]);

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to submit clips",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (!campaign || !detectedPlatform || !agreedToRules) {
      toast({
        title: "Cannot submit",
        description: "Please fill all required fields and agree to the rules",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("submissions").insert({
      campaign_id: campaign.id,
      creator_id: user.id,
      video_url: videoUrl,
      platform: detectedPlatform,
      views: 0,
      likes: 0,
      shares: 0,
    });

    if (error) {
      console.error("Submission error:", error);
      toast({
        title: "Submission failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Clip submitted!",
        description: "Your submission is now pending review",
      });
      onOpenChange(false);
      resetForm();
    }

    setSubmitting(false);
  };

  const resetForm = () => {
    setVideoUrl("");
    setDescription("");
    setDetectedPlatform(null);
    setAgreedToRules(false);
    setUrlError(null);
  };

  if (!campaign) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-display text-foreground">
            Submit Your Clip
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Campaign Info */}
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Submitting to:</p>
            <p className="font-semibold text-foreground">{campaign.title}</p>
            <div className="flex gap-2 mt-2">
              {campaign.platforms.map((platform) => (
                <Badge key={platform} variant="secondary" className="text-xs">
                  {platformIcons[platform]} {platform}
                </Badge>
              ))}
            </div>
          </div>

          {/* Video URL */}
          <div className="space-y-2">
            <Label htmlFor="videoUrl">Video URL</Label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="videoUrl"
                placeholder="https://tiktok.com/@user/video/123..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className={`pl-10 bg-muted border-border ${urlError ? "border-destructive" : ""}`}
              />
              {detectedPlatform && !urlError && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-accent">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-xs">{platformIcons[detectedPlatform]}</span>
                </div>
              )}
            </div>
            {urlError && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {urlError}
              </p>
            )}
          </div>

          {/* Description (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Any notes about your submission..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-muted border-border min-h-[80px]"
            />
          </div>

          {/* Requirements Checklist */}
          <div className="p-4 bg-muted/50 rounded-lg space-y-3">
            <p className="text-sm font-medium text-foreground">Requirements</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                Video length: {campaign.min_length}s - {campaign.max_length}s
              </li>
              {campaign.hashtags.length > 0 && (
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Hashtags: {campaign.hashtags.map((h) => `#${h}`).join(", ")}
                </li>
              )}
              {campaign.mentions.length > 0 && (
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Mentions: {campaign.mentions.map((m) => `@${m}`).join(", ")}
                </li>
              )}
            </ul>
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-start gap-3">
            <Checkbox
              id="agree"
              checked={agreedToRules}
              onCheckedChange={(checked) => setAgreedToRules(checked === true)}
              className="mt-1"
            />
            <Label htmlFor="agree" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
              I confirm that my video meets all campaign requirements and I have the rights to submit this content.
            </Label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="neon"
            onClick={handleSubmit}
            disabled={!videoUrl || !detectedPlatform || !!urlError || !agreedToRules || submitting}
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Clip"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubmitClipModal;
