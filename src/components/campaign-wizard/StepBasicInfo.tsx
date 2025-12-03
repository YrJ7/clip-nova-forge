import { Plus, X, Link } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CampaignData } from "@/pages/brand/CreateCampaign";

interface StepBasicInfoProps {
  data: CampaignData;
  updateData: (updates: Partial<CampaignData>) => void;
}

const StepBasicInfo = ({ data, updateData }: StepBasicInfoProps) => {
  const addReferenceVideo = () => {
    updateData({ referenceVideos: [...data.referenceVideos, ""] });
  };

  const updateReferenceVideo = (index: number, value: string) => {
    const updated = [...data.referenceVideos];
    updated[index] = value;
    updateData({ referenceVideos: updated });
  };

  const removeReferenceVideo = (index: number) => {
    const updated = data.referenceVideos.filter((_, i) => i !== index);
    updateData({ referenceVideos: updated.length ? updated : [""] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-foreground mb-2">Campaign Details</h2>
        <p className="text-muted-foreground">Define your campaign's core information</p>
      </div>

      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Campaign Title</Label>
        <Input
          id="title"
          placeholder="e.g., Summer Dance Challenge"
          value={data.title}
          onChange={(e) => updateData({ title: e.target.value })}
          className="bg-muted border-border"
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Describe what creators should do in this campaign..."
          value={data.description}
          onChange={(e) => updateData({ description: e.target.value })}
          className="bg-muted border-border min-h-[120px]"
        />
      </div>

      {/* Goal */}
      <div className="space-y-2">
        <Label htmlFor="goal">Campaign Goal</Label>
        <Input
          id="goal"
          placeholder="e.g., Increase brand awareness, Drive app downloads"
          value={data.goal}
          onChange={(e) => updateData({ goal: e.target.value })}
          className="bg-muted border-border"
        />
      </div>

      {/* Reference Videos */}
      <div className="space-y-3">
        <Label>Reference Videos (Optional)</Label>
        <p className="text-sm text-muted-foreground">Add links to example videos for inspiration</p>
        
        {data.referenceVideos.map((video, index) => (
          <div key={index} className="flex gap-2">
            <div className="relative flex-1">
              <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="https://tiktok.com/@user/video/123"
                value={video}
                onChange={(e) => updateReferenceVideo(index, e.target.value)}
                className="bg-muted border-border pl-10"
              />
            </div>
            {data.referenceVideos.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeReferenceVideo(index)}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        ))}
        
        <Button
          variant="outline"
          size="sm"
          onClick={addReferenceVideo}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Another Video
        </Button>
      </div>
    </div>
  );
};

export default StepBasicInfo;
