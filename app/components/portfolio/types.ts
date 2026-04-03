export type Project = {
  title: string;
  subtitle: string;
  tags: string[];
  type: "wide" | "square" | "tall";
  variant: "chart" | "mobile" | "cms" | "network";
  bg: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  projectUrl?: string;
};
