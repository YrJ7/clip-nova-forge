import { DollarSign, Trophy, TrendingUp, Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CampaignData } from "@/pages/brand/CreateCampaign";

interface StepRewardsProps {
  data: CampaignData;
  updateData: (updates: Partial<CampaignData>) => void;
}

const rewardTypes = [
  {
    id: "fixed",
    title: "Fixed Per Clip",
    description: "Pay a fixed amount for each approved submission",
    icon: DollarSign,
  },
  {
    id: "contest",
    title: "Contest Based",
    description: "Award prizes to top performing submissions",
    icon: Trophy,
  },
  {
    id: "viral",
    title: "Viral Bonuses",
    description: "Bonus rewards when videos hit view milestones",
    icon: TrendingUp,
  },
];

const StepRewards = ({ data, updateData }: StepRewardsProps) => {
  const addContestPrize = () => {
    const newPlace = data.contestPrizes.length + 1;
    updateData({
      contestPrizes: [...data.contestPrizes, { place: newPlace, amount: 50 }],
    });
  };

  const updateContestPrize = (index: number, amount: number) => {
    const updated = [...data.contestPrizes];
    updated[index].amount = amount;
    updateData({ contestPrizes: updated });
  };

  const removeContestPrize = (index: number) => {
    const updated = data.contestPrizes.filter((_, i) => i !== index);
    updateData({ contestPrizes: updated });
  };

  const addViralBonus = () => {
    updateData({
      viralBonus: [...data.viralBonus, { threshold: 50000, bonus: 100 }],
    });
  };

  const updateViralBonus = (index: number, field: "threshold" | "bonus", value: number) => {
    const updated = [...data.viralBonus];
    updated[index][field] = value;
    updateData({ viralBonus: updated });
  };

  const removeViralBonus = (index: number) => {
    const updated = data.viralBonus.filter((_, i) => i !== index);
    updateData({ viralBonus: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-foreground mb-2">Reward Structure</h2>
        <p className="text-muted-foreground">Choose how you'll compensate creators</p>
      </div>

      {/* Reward Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rewardTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => updateData({ rewardType: type.id as CampaignData["rewardType"] })}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              data.rewardType === type.id
                ? "border-accent bg-accent/10"
                : "border-border bg-muted hover:border-accent/50"
            }`}
          >
            <type.icon
              className={`w-6 h-6 mb-2 ${
                data.rewardType === type.id ? "text-accent" : "text-muted-foreground"
              }`}
            />
            <h3 className="font-semibold text-foreground">{type.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
          </button>
        ))}
      </div>

      {/* Fixed Reward */}
      {data.rewardType === "fixed" && (
        <div className="space-y-4 p-4 bg-muted rounded-lg">
          <Label>Amount Per Approved Clip ($)</Label>
          <div className="relative w-48">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="number"
              value={data.fixedReward}
              onChange={(e) => updateData({ fixedReward: Number(e.target.value) })}
              className="pl-10 bg-background border-border"
            />
          </div>
        </div>
      )}

      {/* Contest Prizes */}
      {data.rewardType === "contest" && (
        <div className="space-y-4 p-4 bg-muted rounded-lg">
          <Label>Prize Distribution</Label>
          {data.contestPrizes.map((prize, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="w-20 text-sm text-muted-foreground">
                {prize.place === 1 ? "🥇 1st" : prize.place === 2 ? "🥈 2nd" : prize.place === 3 ? "🥉 3rd" : `${prize.place}th`}
              </span>
              <div className="relative w-32">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={prize.amount}
                  onChange={(e) => updateContestPrize(index, Number(e.target.value))}
                  className="pl-10 bg-background border-border"
                />
              </div>
              {data.contestPrizes.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeContestPrize(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addContestPrize} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Prize Position
          </Button>
        </div>
      )}

      {/* Viral Bonuses */}
      {data.rewardType === "viral" && (
        <div className="space-y-4 p-4 bg-muted rounded-lg">
          <Label>View Milestones & Bonuses</Label>
          {data.viralBonus.map((bonus, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">At</span>
                <Input
                  type="number"
                  value={bonus.threshold}
                  onChange={(e) => updateViralBonus(index, "threshold", Number(e.target.value))}
                  className="w-32 bg-background border-border"
                />
                <span className="text-sm text-muted-foreground">views, pay</span>
              </div>
              <div className="relative w-24">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={bonus.bonus}
                  onChange={(e) => updateViralBonus(index, "bonus", Number(e.target.value))}
                  className="pl-10 bg-background border-border"
                />
              </div>
              {data.viralBonus.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeViralBonus(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addViralBonus} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Milestone
          </Button>
        </div>
      )}
    </div>
  );
};

export default StepRewards;
