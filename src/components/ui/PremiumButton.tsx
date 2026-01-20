import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface PremiumButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  className?: string;
  disabled?: boolean;
}

export const PremiumButton = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  icon = false,
  className = "",
  disabled = false,
}: PremiumButtonProps) => {
  const baseStyles = "relative overflow-hidden font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25",
    secondary: "bg-surface border border-border text-foreground hover:bg-surface-hover hover:border-primary/30",
    ghost: "bg-transparent text-foreground-secondary hover:text-foreground hover:bg-surface",
    gold: "bg-gradient-to-r from-accent-gold to-amber-600 text-primary-foreground hover:shadow-lg hover:shadow-accent-gold/25",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
      {icon && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
    </motion.button>
  );
};
