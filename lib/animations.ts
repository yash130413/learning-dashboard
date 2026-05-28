// Reusable Framer Motion animation variants

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring", 
      stiffness: 300, 
      damping: 20 
    }
  },
};

export const hoverVariants = {
  rest: { 
    scale: 1,
    boxShadow: "0 0 0 rgba(139, 92, 246, 0)"
  },
  hover: { 
    scale: 1.02,
    boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)",
    transition: { 
      type: "spring", 
      stiffness: 300, 
      damping: 20 
    }
  },
};

export const progressBarVariants = {
  hidden: { width: "0%" },
  visible: (progress: number) => ({
    width: `${progress}%`,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      delay: 0.2,
    },
  }),
};

export const skeletonVariants = {
  pulse: {
    opacity: [0.5, 1, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};
