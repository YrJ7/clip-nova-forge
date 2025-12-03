import { useState } from "react";
import { Search, Filter, Eye, Heart, Share2, CheckCircle, XCircle, Star, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const submissions = [
  {
    id: 1,
    creator: "@gaming_pro",
    avatar: "",
    campaign: "Summer Challenge 2024",
    platform: "TikTok",
    videoUrl: "https://tiktok.com/...",
    thumbnail: "",
    views: "125,000",
    likes: "12,500",
    shares: "2,340",
    viralScore: 87,
    submittedAt: "2 hours ago",
    status: "pending",
    description: "Showcasing the product in my gaming setup, got great engagement!",
  },
  {
    id: 2,
    creator: "@tech_sarah",
    avatar: "",
    campaign: "Product Launch",
    platform: "Instagram",
    videoUrl: "https://instagram.com/...",
    thumbnail: "",
    views: "89,000",
    likes: "8,200",
    shares: "1,100",
    viralScore: 72,
    submittedAt: "5 hours ago",
    status: "pending",
    description: "Tech unboxing with detailed review of all features",
  },
  {
    id: 3,
    creator: "@lifestyle_max",
    avatar: "",
    campaign: "Summer Challenge 2024",
    platform: "TikTok",
    videoUrl: "https://tiktok.com/...",
    thumbnail: "",
    views: "256,000",
    likes: "28,900",
    shares: "5,600",
    viralScore: 94,
    submittedAt: "1 day ago",
    status: "pending",
    description: "Viral trend integration with product placement",
  },
  {
    id: 4,
    creator: "@fitness_jane",
    avatar: "",
    campaign: "Workout Series",
    platform: "YouTube",
    videoUrl: "https://youtube.com/...",
    thumbnail: "",
    views: "45,000",
    likes: "3,200",
    shares: "890",
    viralScore: 58,
    submittedAt: "2 days ago",
    status: "approved",
    description: "Morning workout routine featuring the product",
  },
];

const SubmissionsReview = () => {
  const [selectedSubmission, setSelectedSubmission] = useState<typeof submissions[0] | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display tracking-wide text-foreground">Submissions Review</h1>
        <p className="text-muted-foreground mt-1">Review and approve creator content submissions</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by creator or campaign..." className="pl-10 bg-muted border-border" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <div className="flex gap-2">
          <Button variant="cyber" size="sm">All (47)</Button>
          <Button variant="outline" size="sm">Pending (12)</Button>
          <Button variant="outline" size="sm">Approved (32)</Button>
          <Button variant="outline" size="sm">Rejected (3)</Button>
        </div>
      </div>

      {/* Submissions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {submissions.map((submission) => (
          <div 
            key={submission.id} 
            className="cyber-card overflow-hidden group hover:border-accent/50 transition-all duration-300 cursor-pointer"
            onClick={() => setSelectedSubmission(submission)}
          >
            {/* Thumbnail */}
            <div className="relative aspect-[9/16] bg-muted">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-accent fill-accent" />
                </div>
              </div>
              {/* Viral Score */}
              <div className="absolute top-3 right-3">
                <div className={`px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                  submission.viralScore >= 80 ? "bg-accent text-accent-foreground" :
                  submission.viralScore >= 60 ? "bg-yellow-500 text-yellow-950" :
                  "bg-muted text-muted-foreground"
                }`}>
                  🔥 {submission.viralScore}
                </div>
              </div>
              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <Badge 
                  variant="outline"
                  className={
                    submission.status === "approved" ? "border-accent/50 text-accent bg-accent/10" :
                    submission.status === "rejected" ? "border-destructive/50 text-destructive bg-destructive/10" :
                    "border-yellow-500/50 text-yellow-400 bg-yellow-500/10"
                  }
                >
                  {submission.status}
                </Badge>
              </div>
              {/* Platform */}
              <div className="absolute bottom-3 left-3">
                <Badge variant="outline" className="border-border bg-background/80">
                  {submission.platform}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">
                    {submission.creator.slice(1, 3).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{submission.creator}</p>
                  <p className="text-xs text-muted-foreground">{submission.submittedAt}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{submission.campaign}</p>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" /> {submission.views}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" /> {submission.likes}
                </span>
                <span className="flex items-center gap-1">
                  <Share2 className="w-4 h-4" /> {submission.shares}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Dialog */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-4xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display tracking-wide">Review Submission</DialogTitle>
          </DialogHeader>
          
          {selectedSubmission && (
            <div className="grid grid-cols-2 gap-6">
              {/* Video Preview */}
              <div className="space-y-4">
                <div className="aspect-[9/16] bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 mx-auto text-accent/50 mb-2" />
                    <p className="text-sm text-muted-foreground">Video Preview</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Open on {selectedSubmission.platform}
                </Button>
              </div>

              {/* Details */}
              <div className="space-y-6">
                {/* Creator Info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">
                      {selectedSubmission.creator.slice(1, 3).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-medium text-foreground">{selectedSubmission.creator}</p>
                    <p className="text-sm text-muted-foreground">{selectedSubmission.campaign}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 p-4 rounded-lg bg-muted">
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{selectedSubmission.views}</p>
                    <p className="text-xs text-muted-foreground">Views</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{selectedSubmission.likes}</p>
                    <p className="text-xs text-muted-foreground">Likes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-foreground">{selectedSubmission.shares}</p>
                    <p className="text-xs text-muted-foreground">Shares</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xl font-bold ${
                      selectedSubmission.viralScore >= 80 ? "text-accent" :
                      selectedSubmission.viralScore >= 60 ? "text-yellow-400" :
                      "text-muted-foreground"
                    }`}>{selectedSubmission.viralScore}</p>
                    <p className="text-xs text-muted-foreground">Viral Score</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Creator Note</label>
                  <p className="mt-1 text-foreground">{selectedSubmission.description}</p>
                </div>

                {/* Reject Reason */}
                {selectedSubmission.status === "pending" && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Rejection Reason (optional)</label>
                    <Textarea 
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Explain why this submission is being rejected..."
                      className="mt-1 bg-muted border-border"
                    />
                  </div>
                )}

                {/* Actions */}
                {selectedSubmission.status === "pending" && (
                  <div className="flex gap-3">
                    <Button variant="neon" className="flex-1 gap-2 bg-accent hover:bg-accent/90">
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button variant="outline" className="flex-1 gap-2 border-destructive/50 text-destructive hover:bg-destructive/10">
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                    <Button variant="cyber" className="gap-2">
                      <Star className="w-4 h-4" />
                      Feature
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubmissionsReview;
