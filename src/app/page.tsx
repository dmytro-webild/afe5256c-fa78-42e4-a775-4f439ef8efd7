"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmall"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="TextBuilder"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Build your dream website from simple text."
      description="Enter your idea, watch it unfold. Our AI-powered builder creates responsive, modern websites in seconds without writing a single line of code."
      buttons={[
        {
          text: "Start Building",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=1"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169845.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-watching-business-conference-computer-screen-looking-statistics_482257-125563.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-african-american-entrepreneur-analyzing-company-profit_482257-20207.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169866.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/low-angle-man-using-tablet_23-2148468686.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Join 10,000+ creators"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Web creation evolved."
      description="We are revolutionizing how people build online. Forget drag-and-drop complexity. Simply describe your vision, and our model generates the site."
      bulletPoints={[
        {
          title: "AI Powered",
          description: "Cutting-edge models that interpret your intent perfectly.",
        },
        {
          title: "Fast Deployment",
          description: "From text to live URL in under 60 seconds.",
        },
        {
          title: "Fully Responsive",
          description: "Every site generated is mobile-first and optimized.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/graphic-designers-working-their-desk_1170-1858.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Natural Language Input",
          description: "Describe your business using plain English.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/3d-computer-website-loading-speed-test_107791-17929.jpg",
          },
          items: [],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=2",
          imageAlt: "fast development icon",
        },
        {
          title: "Instant Preview",
          description: "See your site changes in real-time as you refine text.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/technology-hologram-indoors_23-2151833345.jpg",
          },
          items: [],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/graphic-designers-working-their-desk_1170-1858.jpg?_wi=2",
          imageAlt: "fast development icon",
        },
        {
          title: "Mobile First",
          description: "Auto-optimizations for all screens.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tablet-desk-with-copy-space_23-2148697018.jpg",
          },
          items: [],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-man-using-tablet_23-2148468686.jpg?_wi=1",
          imageAlt: "fast development icon",
        },
      ]}
      title="Why choose our builder?"
      description="Powerful features packed into a simple, text-based workflow."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "10k+",
          description: "Sites generated",
        },
        {
          id: "m2",
          value: "99%",
          description: "User satisfaction",
        },
        {
          id: "m3",
          value: "45s",
          description: "Avg. build time",
        },
      ]}
      title="Milestones met."
      description="Our community is growing faster than ever."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO",
          company: "TechCorp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-man-using-tablet_23-2148468686.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          company: "InnovateLab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-successful-businesswoman-posing-with-arms-folded-co-working-coffee-shop-interior-looking-camera-smiling_74855-10345.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Marketing Director",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-man-holding-digital-tablet-looking-camera_23-2148187245.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Product Manager",
          company: "StartupXYZ",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-attractive-company-founder-glasses-casual-outfit-standing-personal-office_176420-7906.jpg",
        },
        {
          id: "5",
          name: "Alex Smith",
          role: "Designer",
          company: "CreativeFlow",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-waitress-using-coffee-machine_107420-12297.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5.0",
          label: "Average Rating",
        },
        {
          value: "24/7",
          label: "Customer Support",
        },
        {
          value: "100%",
          label: "Uptime Rate",
        },
      ]}
      title="What users say."
      description="Don't just take our word for it."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is it free?",
          content: "Yes, we have a generous free tier for everyone.",
        },
        {
          id: "q2",
          title: "Do I need code?",
          content: "Absolutely not. Our AI does all the heavy lifting.",
        },
        {
          id: "q3",
          title: "Can I edit later?",
          content: "Yes, our dashboard allows post-generation editing.",
        },
      ]}
      sideTitle="Questions?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Get Started"
      title="Ready to build?"
      description="Enter your email to get early access to our premium builder features."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="TextBuilder"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
