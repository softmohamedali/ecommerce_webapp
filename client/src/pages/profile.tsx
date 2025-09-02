import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Calendar, LogOut } from "lucide-react";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8" data-testid="profile-loading">
        <div className="max-w-2xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-6"></div>
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null; // Will redirect via useEffect
  }

  const initials = [user.firstName, user.lastName]
    .filter(Boolean)
    .map(name => name[0])
    .join('')
    .toUpperCase() || user.email?.[0]?.toUpperCase() || 'U';

  const displayName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(' ') || user.email || 'User';

  return (
    <div className="container mx-auto px-4 py-8" data-testid="profile-page">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your account information and preferences
          </p>
        </div>

        <Card data-testid="profile-card">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24" data-testid="profile-avatar">
                <AvatarImage 
                  src={user.profileImageUrl || undefined} 
                  alt={displayName}
                />
                <AvatarFallback className="text-lg font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-2xl" data-testid="profile-name">
              {displayName}
            </CardTitle>
            <Badge variant="secondary" className="w-fit mx-auto">
              <User className="w-3 h-3 mr-1" />
              Member
            </Badge>
          </CardHeader>

          <CardContent className="space-y-6">
            <Separator />
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3" data-testid="profile-email">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Email</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {user.email || 'No email provided'}
                  </p>
                </div>
              </div>

              {user.firstName && (
                <div className="flex items-center space-x-3" data-testid="profile-firstname">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">First Name</p>
                    <p className="text-gray-600 dark:text-gray-400">{user.firstName}</p>
                  </div>
                </div>
              )}

              {user.lastName && (
                <div className="flex items-center space-x-3" data-testid="profile-lastname">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Last Name</p>
                    <p className="text-gray-600 dark:text-gray-400">{user.lastName}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3" data-testid="profile-joindate">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Member Since</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={handleLogout}
                data-testid="button-logout"
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}