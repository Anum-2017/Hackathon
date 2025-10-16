import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const articles = [
  {
    title: "Green Living: A Guide for Pakistani Households",
    description: "Discover simple yet effective ways to make your lifestyle more sustainable and eco-friendly.",
    imageId: "sustainable-living",
  },
  {
    title: "The Rise of Renewable Energy in Pakistan",
    description: "Exploring the potential of solar, wind, and hydro power to build a greener future.",
    imageId: "renewable-energy",
  },
  {
    title: "Water Scarcity: Tips for Conservation at Home",
    description: "Every drop counts. Learn how to conserve water in your daily routine.",
    imageId: "water-conservation",
  },
  {
    title: "Building Your Disaster Preparedness Kit",
    description: "A comprehensive checklist for what you need in an emergency situation like a flood or earthquake.",
    imageId: "disaster-preparedness-kit",
  },
  {
    title: "Community Action: The Power of Local Initiatives",
    description: "How local cleanup drives and awareness campaigns are making a difference across the nation.",
    imageId: "community-cleanup",
  },
  {
    title: "Understanding Smog and Its Health Impacts",
    description: "A deep dive into what causes smog in cities like Lahore and how to protect yourself.",
    imageId: "understanding-smog",
  },
];

export default function AwarenessHubPage() {
  return (
    <div className="container max-w-screen-2xl py-8 md:py-12">
        <section className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline md:text-4xl">Awareness Hub</h1>
            <p className="text-lg text-muted-foreground mt-2">
                Educational content on Pakistan’s climate challenges and green living tips.
            </p>
        </section>
        <section className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
                const image = PlaceHolderImages.find(img => img.id === article.imageId);
                return (
                    <Card key={article.title} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">
                        {image && (
                             <div className="relative h-48 w-full">
                                <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={image.imageHint}
                                />
                             </div>
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline">{article.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <p className="text-muted-foreground">{article.description}</p>
                        </CardContent>
                    </Card>
                );
            })}
        </section>
    </div>
  );
}
