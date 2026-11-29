export const socialPreview = {
  width: 1200,
  height: 630,
  rootImage: "/og-root-20261106.png",
  devopsImage: "/devops/og-devops-dark-20261031.png",
  photoImage: "/photo/og-photo-20260630.png",
  webdevImage: "/webdev/og-webdev-ro-20261106.png",
  webdevEnglishImage: "/webdev/og-webdev-en-20261106.png"
} as const;

export const siteMetadata = {
  name: "Radu Circei",
  author: "Radu Circei",
  phone: "+40758081594",
  siteUrl: "https://raduhhr.xyz",
  locale: "en_US",
  defaultDescription:
    "Portfolio of Radu Circei across DevOps, infrastructure, and photography.",
  defaultSocialImage: socialPreview.rootImage,
  defaultSocialImageAlt: "Radu Circei portfolio preview with DevOps, Webdev, and Photo sections.",
  sameAs: [
    "https://github.com/raduhhr",
    "https://www.linkedin.com/in/radu-circei/"
  ]
} as const;

// One description of the person, shared by every page so Google reads the same entity everywhere.
export const personSchema = {
  "@type": "Person",
  "@id": `${siteMetadata.siteUrl}/#person`,
  name: siteMetadata.author,
  url: siteMetadata.siteUrl,
  jobTitle: "Web developer and DevOps support",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cluj-Napoca",
    addressCountry: "RO"
  },
  sameAs: siteMetadata.sameAs,
  knowsAbout: ["Web development", "Static websites", "Astro", "DevOps", "Azure", "Kubernetes", "Linux", "Infrastructure as Code", "Photography"]
};

export const themeColorByTheme = {
  root: {
    light: "#f3ede5",
    dark: "#0d1117"
  },
  devops: {
    light: "#eef2f4",
    dark: "#0d1117"
  },
  photo: {
    light: "#ece2d6",
    dark: "#161011"
  },
  webdev: {
    light: "#edf2f3",
    dark: "#0d1b26"
  }
} as const;

export function absoluteSiteUrl(path: string) {
  return new URL(path, siteMetadata.siteUrl).toString();
}

export function inferImageMimeType(path: string) {
  const cleanPath = path.split("?")[0]?.toLowerCase() ?? "";

  if (cleanPath.endsWith(".png")) return "image/png";
  if (cleanPath.endsWith(".jpg") || cleanPath.endsWith(".jpeg")) return "image/jpeg";
  if (cleanPath.endsWith(".webp")) return "image/webp";
  if (cleanPath.endsWith(".gif")) return "image/gif";

  return undefined;
}
