import Container from "./container";
import { motion } from "motion/react";
export const Footer = () => {
  return (
    <Container className="pb-10">
      <footer className="my-8 flex flex-col items-center gap-4">
        <Signature />
        <p className="text-muted-foreground text-center text-sm text-balance">
          Built upon the amazing work of{" "}
          <a
            className="underline underline-offset-4"
            href="https://www.manuarora.in/?utm_source=chatgpt.com"
          >
            Manu Paaji
          </a>
        </p>
      </footer>
    </Container>
  );
};

const Signature = () => (
  <motion.svg
    role="img"
    aria-label="Ayush"
    viewBox="0 0 184 58"
    className="mx-auto h-8"
  >
    {[
      "M4 43 C14 36 25 13 34 7 C42 3 34 28 37 41 M13 31 Q28 27 42 28",
      "M51 22 Q43 39 54 38 Q60 38 67 23 C62 40 57 55 49 54 Q40 50 60 44",
      "M82 22 Q74 37 81 39 Q88 42 97 22 Q90 39 97 39",
      "M124 22 Q110 21 111 29 Q112 32 118 33 Q125 39 108 41",
      "M136 40 C147 25 158 4 152 5 C145 6 141 30 138 40 C147 27 158 20 158 27 C156 34 151 43 164 38 L178 31",
    ].map((path, index) => (
      <motion.path
        key={path}
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          pathLength: { duration: 0.8, delay: index * 0.4, ease: "easeInOut" },
          opacity: { duration: 0.1, delay: index * 0.4 },
        }}
      />
    ))}
  </motion.svg>
);
