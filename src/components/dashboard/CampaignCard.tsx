import { Clock, Users, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CampaignCardProps {
  id?: string;
  title: string;
  brand: string;
  brandLogo?: string;
  reward: string;
  rewardType: "fixed" | "contest" | "viral";
  deadline: string;
  participants: number;
  tags: string[];
  featured?: boolean;
  onSubmit?: () => void;
}

const CampaignCard = ({
  title,
  brand,
  brandLogo,
  reward,
  rewardType,
  deadline,
  participants,
  tags,
  featured = false,
  onSubmit,
}: CampaignCardProps) => {
  return (
    <div className={`cyber-card p-5 group hover:border-primary/50 transition-all duration-300 ${featured ? 'border-primary/30 bg-primary/5' : ''}`}>
      {featured && (
        <div className="absolute -top-3 left-4">
          <Badge className="bg-primary text-primary-foreground font-display tracking-wider">
            <TrendingUp className="w-3 h-3 mr-1" />
            TRENDING
          </Badge>
        </div>
      )}
      
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
          {brandLogo ? (
            <img src={brandLogo} alt={brand} className="w-full h-full object-cover" />
          ) : (
            <span className="text-lg font-bold text-primary">{brand.charAt(0)}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{brand}</p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs border-border text-muted-foreground">
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <DollarSign className="w-4 h-4 text-primary" />
          <span>{reward}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{deadline}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{participants}</span>
        </div>
      </div>

      {/* Reward Type Badge & Actions */}
      <div className="flex items-center justify-between">
        <Badge 
          variant="outline" 
          className={`
            ${rewardType === 'fixed' && 'border-blue-500/50 text-blue-400 bg-blue-500/10'}
            ${rewardType === 'contest' && 'border-purple-500/50 text-purple-400 bg-purple-500/10'}
            ${rewardType === 'viral' && 'border-primary/50 text-primary bg-primary/10'}
          `}
        >
          {rewardType === 'fixed' && '💰 Fixed'}
          {rewardType === 'contest' && '🏆 Contest'}
          {rewardType === 'viral' && '🔥 Viral'}
        </Badge>
        <div className="flex gap-2">
          {onSubmit && (
            <Button variant="neon" size="sm" onClick={onSubmit}>
              Submit Clip
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
