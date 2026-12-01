import Image from "next/image";
import { ArrowLeft02Icon, Calendar03Icon, Clock01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/data/home";

export function Blog() {
  return (
    <section id="blog" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-primary">وبلاگ سلامت</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            دانستنی‌های ساده برای لبخندی سالم‌تر
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            مقالات کوتاه و کاربردی برای آگاهی بیشتر درباره مراقبت از دندان، لثه و زیبایی لبخند.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.id} className="group overflow-hidden border-border/60 pt-0">
              <div className="relative h-56 overflow-hidden bg-muted">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <Badge className="absolute start-4 top-4 bg-background/90 text-foreground hover:bg-background/90">
                  {post.category}
                </Badge>
              </div>
              <CardContent className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <HugeiconsIcon icon={Calendar03Icon} strokeWidth={1.8} className="size-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <HugeiconsIcon icon={Clock01Icon} strokeWidth={1.8} className="size-4" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-8 text-foreground">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  مطالعه مقاله
                  <HugeiconsIcon icon={ArrowLeft02Icon} strokeWidth={2} className="size-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
