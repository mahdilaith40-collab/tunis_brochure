import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BrochurePageProps {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  children?: ReactNode;
  align?: "left" | "right" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function BrochurePage({
  id,
  title,
  subtitle,
  description,
  image,
  children,
  align = "left",
  theme = "light",
  className,
}: BrochurePageProps) {
  const isDark = theme === "dark";

  return (
    <section
      id={id}
      className={cn(
        "min-w-full h-screen relative flex items-center justify-center overflow-hidden snap-start shrink-0",
        className
      )}
      data-testid={`section-${id}`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div
          className={cn(
            "absolute inset-0 bg-opacity-30 backdrop-blur-[1px]",
            isDark ? "bg-black/40" : "bg-white/10"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: false }}
        className={cn(
          "relative z-10 max-w-lg w-full p-8 md:p-12 mx-4 md:mx-auto shadow-2xl backdrop-blur-md border border-white/20",
          align === "left" ? "md:mr-auto md:ml-20" : align === "right" ? "md:ml-auto md:mr-20" : "mx-auto",
          isDark ? "bg-black/60 text-white" : "bg-white/80 text-foreground"
        )}
      >
        {/* Decorative Border Line */}
        <div className="absolute top-4 left-4 right-4 bottom-4 border border-current opacity-20 pointer-events-none" />

        <div className="relative space-y-6 text-center md:text-left">
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm md:text-base tracking-[0.2em] uppercase font-medium text-primary"
            >
              {subtitle}
            </motion.p>
          )}
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
            {title}
          </h2>

          <div className="w-20 h-1 bg-primary mx-auto md:mx-0" />

          {description && (
            <p className="text-lg md:text-xl font-light leading-relaxed opacity-90">
              {description}
            </p>
          )}

          {children}
        </div>
      </motion.div>
    </section>
  );
}
