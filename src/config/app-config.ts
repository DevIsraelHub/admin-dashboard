import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Admin Dashboard",
  version: packageJson.version,
  copyright: `© ${currentYear}, Ejeh's Admin Dashboard.`,
  meta: {
    title: "Admin Dashboard - Modern Next.js React Admin Dashboard",
    description:
      "Ejeh's Admin Dashboard is a modern, dashboard built with Next.js 15, React.js, Tailwind CSS v4, and shadcn/ui. Perfect for SaaS apps, admin panels, and internal tools—fully customizable and production-ready.",
  },
};
