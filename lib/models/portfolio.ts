import mongoose, { Schema, model, type Model } from "mongoose";
import { PortfolioContent } from "@/lib/portfolio-content";

// Define the portfolio schema
const portfolioSchema = new Schema<PortfolioContent>(
  {
    hero: {
      badge: { type: String, required: true },
      name: { type: String, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
      primaryCta: { type: String, required: true },
      secondaryCta: { type: String, required: true },
      stats: {
        type: [
          {
            label: { type: String, required: true },
            value: { type: String, required: true },
          },
        ],
        default: undefined,
      },
    },
    about: {
      eyebrow: { type: String, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
      points: [String],
    },
    skills: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        icon: { type: String, required: true },
      },
    ],
    projects: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        stack: [String],
        image: { type: String, required: true },
        github: { type: String, required: true },
        live: { type: String, required: true },
      },
    ],
    certifications: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        issuer: { type: String, required: true },
        date: { type: String, required: true },
        link: { type: String, required: true },
        file: String,
      },
    ],
    contact: {
      eyebrow: { type: String, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
      email: { type: String, required: true },
      buttonLabel: { type: String, required: true },
    },
    footer: {
      copyright: { type: String, required: true },
    },
    navbar: {
      brand: { type: String, required: true },
      items: [
        {
          label: { type: String, required: true },
          href: { type: String, required: true },
        },
      ],
    },
    seo: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      keywords: [String],
    },
    socialLinks: [
      {
        id: { type: String, required: true },
        label: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
    profileImage: String,
    resumeFile: String,
  },
  {
    timestamps: true,
  }
);

// Create or get the model
const Portfolio = (mongoose.models.Portfolio as Model<PortfolioContent>) || model<PortfolioContent>("Portfolio", portfolioSchema);

export default Portfolio;
