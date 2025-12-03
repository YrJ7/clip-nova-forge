import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Zap, Building2, Video, Eye, EyeOff } from "lucide-react";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type UserRole = "brand" | "creator";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("creator");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          // Redirect based on role - will be handled after checking role
          setTimeout(() => {
            checkUserRoleAndRedirect(session.user.id);
          }, 0);
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        checkUserRoleAndRedirect(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkUserRoleAndRedirect = async (userId: string) => {
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId);

    if (roles && roles.length > 0) {
      const role = roles[0].role;
      if (role === "brand") {
        navigate("/brand");
      } else {
        navigate("/dashboard");
      }
    }
  };

  const validateForm = () => {
    try {
      authSchema.parse({ email, password });
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: { email?: string; password?: string } = {};
        error.errors.forEach((err) => {
          if (err.path[0] === "email") fieldErrors.email = err.message;
          if (err.path[0] === "password") fieldErrors.password = err.message;
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const redirectUrl = `${window.location.origin}/`;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          display_name: displayName || email.split("@")[0],
        },
      },
    });

    if (error) {
      toast({
        title: "Sign up failed",
        description: error.message === "User already registered" 
          ? "This email is already registered. Please log in instead."
          : error.message,
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (data.user) {
      // Add user role
      const { error: roleError } = await supabase.from("user_roles").insert({
        user_id: data.user.id,
        role: selectedRole,
      });

      if (roleError) {
        console.error("Error setting role:", roleError);
      }

      // Update profile with display name
      await supabase.from("profiles").update({
        display_name: displayName || email.split("@")[0],
      }).eq("user_id", data.user.id);

      toast({
        title: "Account created!",
        description: "Welcome to TrendIt!",
      });

      if (selectedRole === "brand") {
        navigate("/brand");
      } else {
        navigate("/dashboard");
      }
    }
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({
        title: "Login failed",
        description: error.message === "Invalid login credentials"
          ? "Invalid email or password. Please try again."
          : error.message,
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent/20 via-background to-background p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <Zap className="w-6 h-6 text-accent-foreground" />
          </div>
          <span className="font-display text-2xl tracking-wider text-foreground">TRENDIT</span>
        </div>

        <div className="space-y-6">
          <h1 className="font-display text-5xl text-foreground leading-tight">
            Turn Viral Clips Into
            <span className="text-accent block">Real Revenue</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md">
            Join thousands of creators and brands collaborating on trending challenges.
          </p>
        </div>

        <div className="flex gap-8">
          <div>
            <p className="text-3xl font-bold text-accent">50K+</p>
            <p className="text-muted-foreground">Active Creators</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">$2M+</p>
            <p className="text-muted-foreground">Paid Out</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">500+</p>
            <p className="text-muted-foreground">Brands</p>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="font-display text-2xl tracking-wider text-foreground">TRENDIT</span>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-display text-foreground">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-muted-foreground mt-2">
              {isLogin ? "Log in to your account" : "Join TrendIt today"}
            </p>
          </div>

          <form onSubmit={isLogin ? handleLogin : handleSignUp} className="space-y-6">
            {/* Role Selection (Sign Up only) */}
            {!isLogin && (
              <div className="space-y-3">
                <Label>I am a...</Label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("creator")}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedRole === "creator"
                        ? "border-accent bg-accent/10"
                        : "border-border bg-muted hover:border-accent/50"
                    }`}
                  >
                    <Video className={`w-6 h-6 mb-2 ${selectedRole === "creator" ? "text-accent" : "text-muted-foreground"}`} />
                    <h3 className="font-semibold text-foreground">Creator</h3>
                    <p className="text-xs text-muted-foreground">Make clips, earn rewards</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("brand")}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedRole === "brand"
                        ? "border-accent bg-accent/10"
                        : "border-border bg-muted hover:border-accent/50"
                    }`}
                  >
                    <Building2 className={`w-6 h-6 mb-2 ${selectedRole === "brand" ? "text-accent" : "text-muted-foreground"}`} />
                    <h3 className="font-semibold text-foreground">Brand</h3>
                    <p className="text-xs text-muted-foreground">Launch campaigns</p>
                  </button>
                </div>
              </div>
            )}

            {/* Display Name (Sign Up only) */}
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="displayName">
                  {selectedRole === "brand" ? "Brand Name" : "Display Name"}
                </Label>
                <Input
                  id="displayName"
                  type="text"
                  placeholder={selectedRole === "brand" ? "Acme Corp" : "Your name"}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="bg-muted border-border"
                />
              </div>
            )}

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`bg-muted border-border ${errors.email ? "border-destructive" : ""}`}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`bg-muted border-border pr-10 ${errors.password ? "border-destructive" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>

            <Button
              type="submit"
              variant="neon"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Loading..." : isLogin ? "Log In" : "Create Account"}
            </Button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
              className="text-accent hover:underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
