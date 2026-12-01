import Image from "next/image";
import { Calendar03Icon, Stethoscope02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { doctors } from "@/data/home";

export function Doctors() {
  return (
    <section id="doctors" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-primary">تیم پزشکی</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            پزشکان متخصص، همراه شما در هر مرحله
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            تیم ما با تخصص، دقت و نگاه انسان‌محور، بهترین مسیر درمانی را برای شما طراحی می‌کند.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="overflow-hidden border-border/60 pt-0">
              <div className="relative h-72 bg-muted">
                <Image
                  src={doctor.image}
                  alt={`تصویر ${doctor.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{doctor.name}</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-primary">
                      <HugeiconsIcon icon={Stethoscope02Icon} strokeWidth={1.8} className="size-4" />
                      {doctor.specialty}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{doctor.bio}</p>
                <div className="mt-5">
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
                    <HugeiconsIcon icon={Calendar03Icon} strokeWidth={1.8} className="size-4 text-primary" />
                    روزهای حضور
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {doctor.days.map((day) => (
                      <Badge key={day} variant="secondary" className="px-3 py-1">
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button nativeButton={false} render={<a href="#contact" />} variant="outline" className="mt-6 w-full">
                  رزرو نوبت
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
