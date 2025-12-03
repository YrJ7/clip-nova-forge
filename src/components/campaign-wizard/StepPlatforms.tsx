import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CampaignData } from "@/pages/brand/CreateCampaign";

interface StepPlatformsProps {
  data: CampaignData;
  updateData: (updates: Partial<CampaignData>) => void;
}

const platforms = [
  { id: "tiktok", name: "TikTok", icon: "🎵", color: "bg-pink-500/20 border-pink-500" },
  { id: "instagram", name: "Instagram Reels", icon: "📸", color: "bg-purple-500/20 border-purple-500" },
  { id: "youtube", name: "YouTube Shorts", icon: "▶️", color: "bg-red-500/20 border-red-500" },
];

const StepPlatforms = ({ data, updateData }: StepPlatformsProps) => {
  const togglePlatform = (platformId: string) => {
    const updated = data.platforms.includes(platformId)
      ? data.platforms.filter((p) => p !== platformId)
      : [...data.platforms, platformId];
    updateData({ platforms: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-foreground mb-2">Platforms & Duration</h2>
        <p className="text-muted-foreground">Select where creators can submit and set campaign timeline</p>
      </div>

      {/* Platform Selection */}
      <div className="space-y-3">
        <Label>Allowed Platforms</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={cn(
                "p-4 rounded-lg border-2 text-left transition-all",
                data.platforms.includes(platform.id)
                  ? platform.color
                  : "border-border bg-muted hover:border-accent/50"
              )}
            >
              <span className="text-3xl mb-2 block">{platform.icon}</span>
              <h3 className="font-semibold text-foreground">{platform.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {data.platforms.includes(platform.id) ? "Selected" : "Click to select"}
              </p>
            </button>
          ))}
        </div>
        {data.platforms.length === 0 && (
          <p className="text-sm text-destructive">Please select at least one platform</p>
        )}
      </div>

      {/* Campaign Duration */}
      <div className="space-y-4">
        <Label>Campaign Duration</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Start Date */}
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal bg-muted border-border",
                    !data.startDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {data.startDate ? format(data.startDate, "PPP") : "Select start date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={data.startDate}
                  onSelect={(date) => updateData({ startDate: date })}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* End Date */}
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">End Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal bg-muted border-border",
                    !data.endDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {data.endDate ? format(data.endDate, "PPP") : "Select end date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={data.endDate}
                  onSelect={(date) => updateData({ endDate: date })}
                  disabled={(date) => (data.startDate ? date < data.startDate : false)}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {data.startDate && data.endDate && (
          <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg">
            <p className="text-sm text-accent">
              Campaign will run for{" "}
              <span className="font-bold">
                {Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))} days
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StepPlatforms;
