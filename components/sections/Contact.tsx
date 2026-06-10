"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Parallax, ParallaxScroll } from "@/components/Parallax";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { useMotionConfig } from "@/lib/motion";

const services = [
  "Web Application Development",
  "Mobile App Development",
  "AI Agents",
  "AI Employees",
  "Personalized AI Employees",
  "Digital Transformation",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { fadeUp, transition, viewport } = useMotionConfig();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", service: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact form:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="noise relative px-4 py-16 lg:py-[120px] sm:px-6 lg:px-8"
    >
      <ParallaxScroll
        factor={0.05}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(0,212,255,0.1),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Ready to Build Something Amazing?"
          description="Tell us about your project and we'll get back to you within 24 hours."
          center
          className="mx-auto mb-14 text-center"
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={viewport}
            transition={transition}
            className="lg:col-span-3"
          >
            <Card>
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your name" {...register("name")} />
                      {errors.name && (
                        <p className="text-xs text-red-400">{errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Service</Label>
                    <Controller
                      name="service"
                      control={control}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.service && (
                      <p className="text-xs text-red-400">{errors.service.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      {...register("message")}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message →"}
                  </Button>

                  {submitted && (
                    <p className="text-center text-sm text-primary">
                      Message sent! We&apos;ll be in touch soon.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={viewport}
            transition={{ ...transition, delay: 0.1 }}
            className="space-y-4 lg:col-span-2"
          >
            {[
              { icon: Mail, label: "Email", value: "hello@softilab.com", href: "mailto:hello@softilab.com" },
              { icon: Phone, label: "Phone", value: "03010250531", href: "tel:+923010250531" },
              { icon: MapPin, label: "Location", value: "Pakistan" },
            ].map((item) => (
              <Card key={item.label}>
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10">
                    <item.icon className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-foreground transition-colors hover:text-cyan-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
