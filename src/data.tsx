import { Icons } from "@/components/icons";
import { siteConfig } from "@/data/site";

export const DATA = {
  url: siteConfig.url,
  lastUpdated: siteConfig.lastUpdated,
  name: "Alex Lin",
  description: "Interaction designer",
  chinese: {
    name: "林晓",
  },
  navbar: [
    { href: "/", icon: Icons.home, label: "Home" },
    { href: "/blog", icon: Icons.notebook, label: "Blog" },
    { href: "/resume.pdf", icon: Icons.fileuser, label: "CV" },
  ],
  location: "Harbor City",
  locationLink: "https://example.org",
  discover: [{ name: "Template", url: "https://github.com/zhengzangw/nextjs-portfolio-blog-research" }],
  contact: {
    social: {
      email: {
        name: "Email",
        url: "mailto:alex@example.org",
        icon: Icons.email,
        footer: false,
      },
    },
  },
} as const;

export function getEmail(): string {
  return DATA.contact.social.email.url;
}
