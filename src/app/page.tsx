"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Bell, BookOpen, Briefcase, Building, Building2, Calendar, Car, DollarSign, Globe, Leaf, Mountain, Newspaper, ShieldCheck, Sparkles, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About RCU",
          id: "#about-rcu",
        },
        {
          name: "Heritage",
          id: "#cultural-heritage",
        },
        {
          name: "Tourism",
          id: "#tourism-hospitality",
        },
        {
          name: "Infrastructure",
          id: "#infrastructure-mobility",
        },
        {
          name: "Sustainability",
          id: "#sustainability-conservation",
        },
        {
          name: "Community",
          id: "#community-economic",
        },
        {
          name: "Arts & Events",
          id: "#arts-culture",
        },
        {
          name: "Governance",
          id: "#governance-delivery",
        },
        {
          name: "Investment",
          id: "#investment-partnership",
        },
        {
          name: "News",
          id: "#news-media",
        },
      ]}
      brandName="Royal Commission for AlUla"
      bottomLeftText="Global Community"
      bottomRightText="connect@rcu.gov.sa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="RCU"
      description="Shaping the Future of Heritage and Sustainable Tourism. The Royal Commission for AlUla is transforming AlUla into a world-class destination for culture, heritage, nature, and innovation aligned with Saudi Vision 2030."
      buttons={[
        {
          text: "Explore Projects",
          href: "#cultural-heritage",
        },
        {
          text: "Discover AlUla",
          href: "#tourism-hospitality",
        },
        {
          text: "Investment Opportunities",
          href: "#investment-partnership",
        },
      ]}
      buttonAnimation="slide-up"
      videoSrc="http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg?_wi=1"
      imageAlt="Cinematic desert view of AlUla"
      videoAriaLabel="Cinematic desert video of AlUla showcasing heritage and future"
      showDimOverlay={true}
      imageSrc="http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg?_wi=2"
    />
  </div>

  <div id="about-rcu" data-section="about-rcu">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Us"
      tagIcon={Sparkles}
      tagAnimation="slide-up"
      title="Visionary Leadership for a Global Legacy"
      description="Founded in 2017, the Royal Commission for AlUla is the driving force behind the visionary transformation of AlUla into a world-class cultural, heritage, and tourism destination."
      subdescription="Aligned with Saudi Vision 2030, our mission is to preserve AlUla's rich heritage, foster sustainable growth, and create unparalleled experiences that inspire and connect the world."
      icon={Building}
      imageSrc="http://img.b2bpic.net/free-photo/hackers-exploiting-network-backdoors_482257-82201.jpg?_wi=1"
      imageAlt="Conceptual image showing Vision 2030 blueprint and futuristic city planning"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="rcu-achievements" data-section="rcu-achievements">
      <MetricCardOne
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "2017",
          title: "RCU Founded",
          description: "Establishment of the Royal Commission for AlUla to spearhead transformative projects.",
          icon: Calendar,
        },
        {
          id: "m2",
          value: "4",
          title: "Strategic Pillars",
          description: "Culture, Heritage, Nature, and Innovation guiding all development efforts.",
          icon: ShieldCheck,
        },
        {
          id: "m3",
          value: "100+",
          title: "Global Partnerships",
          description: "Collaborations with leading international institutions and experts.",
          icon: Briefcase,
        },
        {
          id: "m4",
          value: "$15B+",
          title: "Investments",
          description: "Committed capital towards infrastructure, hospitality, and cultural projects.",
          icon: Wallet,
        },
      ]}
      title="Milestones of Transformation"
      description="Our journey since 2017 has been marked by significant progress in heritage preservation, sustainable development, and global outreach, driven by innovation and strategic partnerships."
    />
  </div>

  <div id="cultural-heritage" data-section="cultural-heritage">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Hegra UNESCO World Heritage Site",
          description: "The first UNESCO World Heritage Site in Saudi Arabia, meticulously preserved and opened for discovery.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fantasy-scene-with-surreal-landscape_23-2151254450.jpg",
              imageAlt: "Hegra ancient tomb facade in desert",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/theatrical-mask-fragment-theater-decoration-with-beautiful-marble-carving-history-heritage-ancient-civilizations-aegean-region-turkey-vacation-travel_166373-3610.jpg",
              imageAlt: "Dadan ancient rock carvings",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-futuristic-technologies_23-2151941525.jpg",
              imageAlt: "AlUla Old Town historic alleyway",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg?_wi=3",
          imageAlt: "hegra ancient tomb facade desert",
        },
        {
          title: "Archaeological Discoveries",
          description: "Ongoing excavations reveal new insights into ancient civilizations, continuously enriching our understanding of human history.",
          bentoComponent: "reveal-icon",
          icon: Mountain,
          imageSrc: "http://img.b2bpic.net/free-photo/hackers-exploiting-network-backdoors_482257-82201.jpg?_wi=2",
          imageAlt: "hegra ancient tomb facade desert",
        },
        {
          title: "Digital Heritage Preservation",
          description: "Utilizing cutting-edge technology for 3D mapping, scanning, and virtual experiences to safeguard and share AlUla's heritage globally.",
          bentoComponent: "reveal-icon",
          icon: Globe,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-white-hotel-egypt-eastern-style-resort-with-nice-big-pool-pretty-girl-model-wearing-black-swimsuit-posing-middle-pool-vacation-holiday-summertime_197531-3135.jpg?_wi=1",
          imageAlt: "hegra ancient tomb facade desert",
        },
      ]}
      title="Preserving a 200,000-Year Legacy Through Digital Heritage"
      description="Explore AlUla's monumental sites like Hegra, Dadan, and Jabal Ikmah. Our commitment to UNESCO compliance and international partnerships ensures the protection and digital preservation of these invaluable archaeological treasures."
      tag="Ancient Wonders, Future Innovations"
      tagIcon={BookOpen}
      tagAnimation="slide-up"
    />
  </div>

  <div id="tourism-hospitality" data-section="tourism-hospitality">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="one-large-right-three-stacked-left"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Aman Resort AlUla",
          price: "Exclusive",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-white-hotel-egypt-eastern-style-resort-with-nice-big-pool-pretty-girl-model-wearing-black-swimsuit-posing-middle-pool-vacation-holiday-summertime_197531-3135.jpg?_wi=2",
          imageAlt: "Aman Resort AlUla luxury pool in desert",
        },
        {
          id: "p2",
          name: "Banyan Tree AlUla",
          price: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sauna-sunlight-premium-sauna-panoramic-view_169016-68907.jpg",
          imageAlt: "Banyan Tree AlUla villa exterior",
        },
        {
          id: "p3",
          name: "Eco-Tourism Lodges",
          price: "Sustainable",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-nature-aerial-view_23-2151912627.jpg",
          imageAlt: "Eco-tourism lodge in AlUla",
        },
        {
          id: "p4",
          name: "Luxury Glamping",
          price: "Unique Stay",
          imageSrc: "http://img.b2bpic.net/free-photo/table-arrangement-with-dragon-fruit-snacks-outdoors_23-2150295979.jpg",
          imageAlt: "Luxury glamping setup in AlUla desert",
        },
        {
          id: "p5",
          name: "Visitor Center Experiences",
          price: "Guided Tours",
          imageSrc: "http://img.b2bpic.net/free-photo/hikers-top_181624-426.jpg",
          imageAlt: "Modern AlUla Visitor Center",
        },
        {
          id: "p6",
          name: "Adventure Activities",
          price: "Bespoke",
          imageSrc: "http://img.b2bpic.net/free-photo/dogs-enjoying-beautiful-view-hot-balloons-sky-sunset-cappadocia-turkey_181624-23905.jpg",
          imageAlt: "Hot air balloons over AlUla",
        },
      ]}
      title="Curating World-Class Experiences in a Timeless Landscape"
      description="Discover unparalleled luxury with resorts like Aman and Banyan Tree, alongside eco-tourism lodges. Our phased development strategy and global partnerships are establishing AlUla as a premium destination for discerning travelers."
      tag="Luxury Destinations"
      tagAnimation="slide-up"
    />
  </div>

  <div id="infrastructure-mobility" data-section="infrastructure-mobility">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "AlUla International Airport Expansion",
          description: "Enhancing global connectivity with state-of-the-art facilities and increased capacity.",
          bentoComponent: "globe",
          imageSrc: "http://img.b2bpic.net/free-photo/surreal-geometric-shapes-barren-desert_23-2151296326.jpg",
          imageAlt: "sharaan nature reserve landscape aerial",
        },
        {
          title: "Smart City Infrastructure",
          description: "Integrating cutting-edge technology for efficient resource management and an elevated urban experience.",
          bentoComponent: "reveal-icon",
          icon: Building2,
          imageSrc: "http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg?_wi=4",
          imageAlt: "sharaan nature reserve landscape aerial",
        },
        {
          title: "Sustainable Mobility Systems",
          description: "Promoting EV transportation and smart transit solutions to minimize environmental impact.",
          bentoComponent: "reveal-icon",
          icon: Car,
          imageSrc: "http://img.b2bpic.net/free-photo/hackers-exploiting-network-backdoors_482257-82201.jpg?_wi=3",
          imageAlt: "sharaan nature reserve landscape aerial",
        },
      ]}
      title="Building a Sustainable Tomorrow, Today"
      description="AlUla is pioneering smart city infrastructure, from the expanded International Airport to EV transportation and advanced digital networks. Government-funded initiatives and private sector partnerships drive our smart and sustainable development."
      tag="Smart Future"
      tagIcon={Car}
      tagAnimation="slide-up"
    />
  </div>

  <div id="sustainability-conservation" data-section="sustainability-conservation">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m5",
          value: "12.5k",
          title: "Sharaan Reserve Hectares",
          description: "Dedicated protected area for natural habitat restoration and wildlife conservation.",
          icon: Globe,
        },
        {
          id: "m6",
          value: "200+",
          title: "Species Protected",
          description: "Active programs for the reintroduction and protection of native flora and fauna.",
          icon: Mountain,
        },
        {
          id: "m7",
          value: "100%",
          title: "Renewable Energy Target",
          description: "Aiming for full reliance on clean energy sources across the region.",
          icon: Sparkles,
        },
      ]}
      title="Harmony with Nature: Protecting AlUla’s Pristine Ecosystems"
      description="Through initiatives like the Sharaan Nature Reserve and reintroduction programs for Arabian oryx and Ibex, we are committed to biodiversity monitoring, renewable energy, and water conservation, ensuring AlUla’s natural beauty thrives."
      tag="Green AlUla"
      tagIcon={Leaf}
      tagAnimation="slide-up"
    />
  </div>

  <div id="community-economic" data-section="community-economic">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "AlUla Future Leaders",
        "SME Catalyst Program",
        "Heritage Skills Academy",
        "Community Artisans Guild",
        "Sustainable Tourism Alliance",
        "Youth Empowerment Initiative",
        "Digital Skills Workshop",
      ]}
      title="Fostering Prosperity and Opportunity for All"
      description="Our programs drive Saudization, support SMEs, and cultivate entrepreneurship through education and training. We are committed to integrating local communities into AlUla's tourism value chain, creating sustainable economic growth."
      tag="Empowering Our People"
      tagIcon={Briefcase}
      tagAnimation="slide-up"
      speed={50}
      showCard={false}
    />
  </div>

  <div id="arts-culture" data-section="arts-culture">
      <BlogCardOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="A Global Stage for Creativity and Inspiration"
      description="From the iconic Winter at Tantora to international festivals and immersive art installations, AlUla is a vibrant hub for creative expression. Our global collaborations position AlUla as a leader in cultural programming."
      tag="Cultural Renaissance"
      tagIcon={Bell}
      tagAnimation="slide-up"
      blogs={[
        {
          id: "b1",
          category: "Festivals",
          title: "Winter at Tantora: A Season of Wonders",
          excerpt: "Experience the magic of AlUla's premier cultural festival, blending music, art, and heritage under the desert sky.",
          imageSrc: "http://img.b2bpic.net/free-photo/astronaut-wearing-spacesuit_23-2151898573.jpg",
          imageAlt: "Winter at Tantora festival light show",
          authorName: "RCU Events Team",
          authorAvatar: "http://img.b2bpic.net/free-photo/full-shot-couple-spending-time-outdoors_23-2150494479.jpg",
          date: "Jan 2024",
        },
        {
          id: "b2",
          category: "Art",
          title: "Desert X AlUla: Art Amidst Ancient Landscapes",
          excerpt: "International artists create stunning installations, inviting dialogue between contemporary art and historic nature.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-practicing-yoga_1385-728.jpg",
          imageAlt: "Desert X AlUla art installation",
          authorName: "RCU Arts",
          authorAvatar: "http://img.b2bpic.net/free-photo/businesswoman-posing-with-notebook-white-wall_114579-64290.jpg",
          date: "Mar 2024",
        },
        {
          id: "b3",
          category: "Music",
          title: "Sounds of AlUla: Global Melodies Resonate",
          excerpt: "A series of concerts and performances featuring renowned international and regional artists in breathtaking venues.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-friends-having-fun-cinema-open-air_23-2149477076.jpg",
          imageAlt: "Concert stage in AlUla desert",
          authorName: "RCU Culture",
          authorAvatar: "http://img.b2bpic.net/free-photo/family-reading-book_23-2147638907.jpg",
          date: "Apr 2024",
        },
      ]}
    />
  </div>

  <div id="governance-delivery" data-section="governance-delivery">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      members={[
        {
          id: "m1",
          name: "HRH Prince Badr",
          role: "Governor",
          description: "Leading the Royal Commission for AlUla's strategic direction and vision for global impact.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-office-table-meeting_23-2148817064.jpg",
          imageAlt: "HRH Prince Badr portrait",
        },
        {
          id: "m2",
          name: "Executive Team Lead",
          role: "Chief Executive Officer",
          description: "Overseeing operational excellence and the successful execution of AlUla's transformative projects.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-business-people-reading-book-together_1262-5098.jpg",
          imageAlt: "RCU Executive Team Leader",
        },
        {
          id: "m3",
          name: "Strategic Advisor",
          role: "Chief Strategy Officer",
          description: "Guiding the long-term planning and alignment of all initiatives with Vision 2030 objectives.",
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-discussing-new-ideas-business-meeting_176420-5034.jpg",
          imageAlt: "RCU Chief Strategy Officer",
        },
      ]}
      title="Driving Vision 2030 Through Integrated Governance"
      description="The RCU’s centralized governance model, supported by robust PMO structures and international consultants, ensures efficient and strategic delivery of AlUla’s transformation, embodying a hybrid framework for success."
      tag="Strategic Stewardship"
      tagIcon={Briefcase}
      tagAnimation="slide-up"
    />
  </div>

  <div id="investment-partnership" data-section="investment-partnership">
      <PricingCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Entry Level",
          name: "Cultural Partnership",
          price: "Open",
          buttons: [
            {
              text: "Explore Options",
              href: "#",
            },
          ],
          features: [
            "Access to cultural events",
            "Branding opportunities",
            "Community engagement programs",
          ],
        },
        {
          id: "p2",
          badge: "Recommended",
          name: "Strategic Investment",
          price: "Tailored",
          buttons: [
            {
              text: "Inquire Now",
              href: "#",
            },
          ],
          features: [
            "Direct investment opportunities",
            "Access to RCU's network",
            "Exclusive economic reports",
            "Priority project participation",
          ],
        },
        {
          id: "p3",
          badge: "Premium",
          name: "Visionary Partnership",
          price: "Custom",
          buttons: [
            {
              text: "Contact Team",
              href: "#",
            },
          ],
          features: [
            "Co-creation of new ventures",
            "Dedicated RCU liaison",
            "Long-term strategic alignment",
            "Global recognition and influence",
          ],
        },
      ]}
      title="Unlock Opportunities in AlUla’s Dynamic Growth"
      description="Discover strategic investment opportunities and Public-Private Partnerships that align with AlUla's rapid development. Access comprehensive reports and economic indicators to become a partner in our shared vision."
      tag="Invest in the Future"
      tagIcon={DollarSign}
      tagAnimation="slide-up"
    />
  </div>

  <div id="news-media" data-section="news-media">
      <BlogCardOne
      textboxLayout="default"
      useInvertedBackground={true}
      title="Stay Informed with the Royal Commission for AlUla"
      description="Access our latest press releases, executive announcements, publications, and event coverage. Our media center provides comprehensive resources and galleries to keep you updated on AlUla's journey of transformation."
      tag="Latest Insights"
      tagIcon={Newspaper}
      tagAnimation="slide-up"
      blogs={[
        {
          id: "nb1",
          category: "Press Release",
          title: "RCU Announces Major Infrastructure Milestone",
          excerpt: "A significant step forward in AlUla's smart city development has been achieved.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ej0hes",
          imageAlt: "Government officials at a press conference",
          authorName: "RCU Communications",
          authorAvatar: "http://img.b2bpic.net/free-photo/successful-business-people-mask-covid-19-pandemin_53876-96133.jpg",
          date: "May 10, 2024",
        },
        {
          id: "nb2",
          category: "Executive Update",
          title: "Governor's Address: Vision 2030 Progress",
          excerpt: "HRH Prince Badr shares insights on AlUla's role in achieving national strategic goals.",
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-scenery-view-mountains_23-2148922200.jpg",
          imageAlt: "Executive giving a speech",
          authorName: "Office of the Governor",
          authorAvatar: "http://img.b2bpic.net/free-photo/cheerful-young-multiethnic-friends-students-outdoors-using-tablet_171337-18178.jpg",
          date: "May 01, 2024",
        },
        {
          id: "nb3",
          category: "Publication",
          title: "The Future of Heritage: An AlUla Report",
          excerpt: "A deep dive into innovative approaches to cultural preservation and sustainable tourism.",
          imageSrc: "http://img.b2bpic.net/free-psd/flat-design-press-kit-template_23-2150246288.jpg",
          imageAlt: "Digital report interface on a screen",
          authorName: "RCU Research",
          authorAvatar: "http://img.b2bpic.net/free-photo/view-ancient-scroll-writing-documenting-history_23-2151751680.jpg",
          date: "Apr 25, 2024",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Discover AlUla",
          items: [
            {
              label: "Heritage Sites",
              href: "#cultural-heritage",
            },
            {
              label: "Luxury Tourism",
              href: "#tourism-hospitality",
            },
            {
              label: "Arts & Culture",
              href: "#arts-culture",
            },
          ],
        },
        {
          title: "RCU Initiatives",
          items: [
            {
              label: "Sustainability",
              href: "#sustainability-conservation",
            },
            {
              label: "Community Development",
              href: "#community-economic",
            },
            {
              label: "Smart Infrastructure",
              href: "#infrastructure-mobility",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Investment Portal",
              href: "#investment-partnership",
            },
            {
              label: "News & Media",
              href: "#news-media",
            },
            {
              label: "Contact Us",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© Royal Commission for AlUla"
      bottomRightText="Aligned with Saudi Vision 2030"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
