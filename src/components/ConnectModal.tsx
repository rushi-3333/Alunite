import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Twitter, Facebook, Mail, Phone } from "lucide-react";

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    instagram_link?: string;
    twitter_link?: string;
    facebook_link?: string;
    linkedin_link?: string;
  };
}

export const ConnectModal = ({ isOpen, onClose, user }: ConnectModalProps) => {
  const hasAnySocial = user.instagram_link || user.twitter_link || user.facebook_link || user.linkedin_link;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect with {user.first_name} {user.last_name}</DialogTitle>
          <DialogDescription>
            Choose how you'd like to connect
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {user.email && (
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => window.open(`mailto:${user.email}`, '_blank')}
            >
              <Mail className="mr-2 h-4 w-4" />
              Email: {user.email}
            </Button>
          )}
          
          {user.phone && (
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => window.open(`tel:${user.phone}`, '_blank')}
            >
              <Phone className="mr-2 h-4 w-4" />
              Phone: {user.phone}
            </Button>
          )}
          
          {hasAnySocial && (
            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground mb-3">Social Media</p>
              <div className="grid grid-cols-2 gap-2">
                {user.linkedin_link && (
                  <Button
                    variant="outline"
                    onClick={() => window.open(user.linkedin_link, '_blank')}
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </Button>
                )}
                
                {user.instagram_link && (
                  <Button
                    variant="outline"
                    onClick={() => window.open(user.instagram_link, '_blank')}
                  >
                    <Instagram className="mr-2 h-4 w-4" />
                    Instagram
                  </Button>
                )}
                
                {user.twitter_link && (
                  <Button
                    variant="outline"
                    onClick={() => window.open(user.twitter_link, '_blank')}
                  >
                    <Twitter className="mr-2 h-4 w-4" />
                    Twitter
                  </Button>
                )}
                
                {user.facebook_link && (
                  <Button
                    variant="outline"
                    onClick={() => window.open(user.facebook_link, '_blank')}
                  >
                    <Facebook className="mr-2 h-4 w-4" />
                    Facebook
                  </Button>
                )}
              </div>
            </div>
          )}
          
          {!user.email && !user.phone && !hasAnySocial && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No contact information available
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
