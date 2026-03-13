// src/components/home/Hero.tsx
import Link from "next/link";
import Image from "next/image";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs";
import React, { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  asChild?: boolean;
};

export function Hero() {
  return (
    // 1. REMOVED 'overflow-hidden' (the closed box). The image can now bleed upwards!
    // 2. Added 'pt-20 md:pt-24' to bring the text higher up on the screen.
    <section className="relative pt-20 pb-20 md:pt-24 md:pb-32">
      
      <div className="container relative z-10 grid gap-10 md:grid-cols-2 md:items-center">
        
        {/* TEXT CONTENT COLUMN */}
        <div className="space-y-2 m x-w-2xl">
          <Badge variant="outline" className="bg-white/60 backdrop-blur-sm">
            Intelligence, emotion, and systems in one place
          </Badge>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              The intelligence company
              <span className="block text-neutral-500">
                building the next era.
              </span>
            </h1>
            <p className="text-sm text-neutral-700 max-w-xl">
              SHV Groups is a multi-division lab working on AGI, emotional AI,
              neuroscience-inspired models, robotics, and spaces where all of it
              shows up in the real world.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/products">Explore products</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/research">Read research</Link>
            </Button>
          </div>

          <Tabs defaultValue="builders" className="mt-4">
            <TabsList>
              <TabsTrigger value="builders">For builders</TabsTrigger>
              <TabsTrigger value="partners">For partners</TabsTrigger>
              <TabsTrigger value="learners">For learners</TabsTrigger>
            </TabsList>

            <TabsContent value="builders">
              <p className="text-xs text-neutral-600 max-w-md">
                Access SHV models via APIs, build on Eunoia and Velin, and use a
                stack designed for real products—not just demos.
              </p>
            </TabsContent>
            <TabsContent value="partners">
              <p className="text-xs text-neutral-600 max-w-md">
                Work with SHV on long-term, high-stakes problems across defense,
                research, and emerging industries.
              </p>
            </TabsContent>
            <TabsContent value="learners">
              <p className="text-xs text-neutral-600 max-w-md">
                Enter Utopian Space, learn directly from SHV systems and people,
                and ship work that could sit alongside real projects.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* MOBILE IMAGE */}
        <div className="relative h-[300px] w-full md:hidden">
           <Image 
              src="/graphics/hero3.png" 
              alt="Blue Graphic Visual"
              fill
              className="object-contain"
            />
        </div>
      </div>

      {/* DESKTOP IMAGE */}
      {/* 3. CHANGED position to `-top-32` to aggressively pull the graphic up into the header space.
          4. REMOVED `translate-x-[3%]` so we don't get a horizontal scrollbar.
          5. ADDED `object-right-top` to anchor the image strictly to the top edge. 
      */}
     <div className="hidden md:block absolute -top-20 right-0 w-[80vw] h-[150%] pointer-events-none z-0"> 
        <Image 
          src="/graphics/hero3.png" 
          alt="Blue Graphic Visual"
          fill
          className="object-contain object-right-top"
          priority
        />
      </div>
    </section>
  );
}