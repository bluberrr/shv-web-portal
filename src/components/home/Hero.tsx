// components/home/Hero.tsx
import Link from "next/link";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs";
import { DottedSphere } from "../../components/graphics/DottedSphere";
import React, { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  asChild?: boolean;
};

export function Hero() {
  return (
    <section className="section">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-center">
        <div className="space-y-6">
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

        <div className="relative flex items-center justify-center">
          <div className="relative">
            <DottedSphere />
            <div className="pointer-events-none absolute inset-0 rounded-full border border-neutral-200/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
