'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Send, Clock } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";


type Post = {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
};

const initialPosts: Post[] = [
  {
    id: 1,
    author: 'Ali Khan',
    avatar: 'https://i.pravatar.cc/150?u=ali-khan',
    content: 'Heavy smog reported near Kalma Chowk, Lahore. Visibility is very low. Please drive carefully.',
    timestamp: '2 hours ago',
  },
  {
    id: 2,
    author: 'Fatima Ahmed',
    avatar: 'https://i.pravatar.cc/150?u=fatima-ahmed',
    content: 'A community-led tree plantation drive is happening this Sunday at Clifton Beach, Karachi. Volunteers are welcome!',
    timestamp: '5 hours ago',
  },
  {
    id: 3,
    author: 'Bilal Malik',
    avatar: 'https://i.pravatar.cc/150?u=bilal-malik',
    content: 'Water levels in the local canal in our village near Multan are rising. Keeping an eye on the situation and will post updates.',
    timestamp: '1 day ago',
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPostContent, setNewPostContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
        const newPost: Post = {
            id: Date.now(),
            author: 'Guest User',
            avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
            content: newPostContent,
            timestamp: 'Just now',
        };
        setPosts([newPost, ...posts]);
        setNewPostContent('');
        setIsSubmitting(false);
        toast({
            title: "Update Shared!",
            description: "Your local update has been posted to the community feed.",
        });
    }, 1000);
  };

  return (
    <div className="container max-w-4xl mx-auto py-8 md:py-12">
        <section className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline md:text-4xl">Community Resilience</h1>
            <p className="text-lg text-muted-foreground mt-2">
                Share and view verified local climate and environmental updates.
            </p>
        </section>

        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="font-headline">Share an Update</CardTitle>
                <CardDescription>What's happening in your area? Let the community know.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmitPost} className="space-y-4">
                    <Textarea
                        placeholder="e.g., Heavy rain starting in Sector F-8, Islamabad..."
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        rows={3}
                        disabled={isSubmitting}
                    />
                    <div className="flex justify-end">
                        <Button type="submit" disabled={isSubmitting || !newPostContent.trim()}>
                            <Send className="mr-2 h-4 w-4" />
                            {isSubmitting ? 'Posting...' : 'Post Update'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>

        <section className="space-y-6">
            {posts.map((post) => (
                <Card key={post.id}>
                    <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                            <Avatar>
                                <AvatarImage src={post.avatar} alt={post.author} />
                                <AvatarFallback><User /></AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                                    <p className="font-semibold">{post.author}</p>
                                    <div className="flex items-center text-xs text-muted-foreground mt-1 sm:mt-0">
                                        <Clock className="mr-1 h-3 w-3" />
                                        <span>{post.timestamp}</span>
                                    </div>
                                </div>
                                <p className="mt-2 text-sm text-foreground/90">{post.content}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </section>
    </div>
  );
}
