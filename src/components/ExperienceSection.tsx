import React from "react";
import type { IconType } from "react-icons";
import {
  SiCloudflare,
  SiFastapi,
  SiLinux,
  SiMqtt,
  SiNextdotjs,
  SiNvidia,
  SiRaspberrypi,
  SiReact,
  SiTypescript,
  SiWireshark,
  SiZod,
} from "react-icons/si";
import { Timeline } from "@/components/ui/timeline";
import ExperienceCard from "./ExperienceCard";

// Helper to subtly emphasize key skills and metrics inside highlight bullets
const B = ({
  icon: Icon,
  children,
}: {
  icon?: IconType;
  children: React.ReactNode;
}) => (
  <strong
    className={`font-semibold text-foreground${Icon ? " whitespace-nowrap" : ""}`}
  >
    {Icon && (
      <Icon
        className="inline-block h-3.5 w-3.5 -mt-0.5 mr-1.5 text-primary"
        aria-hidden="true"
      />
    )}
    {children}
  </strong>
);

// EXPERIENCE DATA: Centralized source of truth for timeline entries
const experienceData = [
    {
    period: "Sept 2026 – Present",
    role: "Firmware Development and Test Co-op",
    company: "General Dynamics Mission Systems–Canada",
    location: "Calgary, Alberta",
    logo: "/images/gdms-logo.jpg",
    url: "https://gdmissionsystems.ca/",
    highlights: [
    ],
    skills: [
    ]
  },
  {
    period: "Jul 2026 – Sept 2026",
    role: "Research Associate",
    company: "University of Calgary",
    location: "Calgary, Alberta",
    logo: "/images/uofc-60th-anniversary-logo.jpg",
    url: "https://www.ucalgary.ca/",
    highlights: [
      <>Built a multi-cluster IIoT testbed with <B icon={SiMqtt}>MQTT</B>-based sensor communication, <B icon={SiRaspberrypi}>Raspberry Pi</B> data aggregation, and <B icon={SiNvidia}>Jetson Nano</B> edge servers running <B icon={SiFastapi}>FastAPI</B> to automate synchronized dataset collection for <B>AI-based threat detection</B>.</>,
      <>Developed a configurable <B>DoS/DDoS cyberattack</B> simulation pipeline supporting <B>ICMP</B> and <B>TCP SYN flood</B> scenarios, with adjustable traffic rates and IP spoofing.</>,
      <>Deployed a containerized network monitoring stack using <B>Zeek</B>, <B>Suricata</B>, and <B icon={SiWireshark}>Wireshark</B> on <B icon={SiLinux}>embedded Linux</B> hardware to analyze port-mirrored traffic.</>,
    ],
    skills: [
      "Cybersecurity", 
      "IoT", 
      "Networking", 
      "Docker",
      "Linux",
    ]
  },
  {
    period: "Jun 2026 – Sept 2026",
    role: "Software Developer",
    company: "BES Engineering",
    location: "Calgary, Alberta",
    logo: "/images/beseng-logo.png",
    url: "https://www.beseng.ca",
    highlights: [
      <>Architected and deployed a production <B icon={SiNextdotjs}>Next.js</B> web application using <B icon={SiTypescript}>TypeScript</B> and <B icon={SiReact}>React Server Components</B>, developing reusable frontend components, backend serverless workflows, and deployment configurations.</>,
      <>Engineered a secure lead generation pipeline integrating <B icon={SiCloudflare}>Cloudflare Turnstile</B>, server-side <B icon={SiZod}>Zod</B> validation, and transactional email APIs to ensure reliable user input processing while preventing automated spam with zero friction.</>
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "Zod",
      "Cloudflare",
    ]
  },
  {
    period: "Oct 2022 – Jun 2026",
    role: "Financial Analyst",
    company: "BES Engineering",
    location: "Calgary, Alberta",
    logo: "/images/beseng-logo.png",
    url: "https://www.beseng.ca",
    highlights: [
      <>Spearheaded creation of an <B>XGBoost</B> market predictor trained on <B>60M+ data points</B> to optimize limit order pricing.</>,
      <>Managed a <B>diversified equity portfolio</B>, identifying short-term market mispricing opportunities during periods of elevated volatility.</>,
      <>Identified tax-saving opportunities resulting in annual savings <B>exceeding $10,000</B>.</>,
      <>Automated portfolio allocation workflows with custom software, reducing manual processing time by <B>over 65%</B>.</>
    ],
    skills: [
      "Python",
      "XGBoost",
      "Portfolio Management",
      "Data Analysis",
      "Automation"
    ]
  },
  {
    period: "Oct 2022 – Jun 2026",
    role: "Junior Electrical Designer",
    company: "BES Engineering",
    location: "Calgary, Alberta",
    logo: "/images/beseng-logo.png",
    url: "https://www.beseng.ca",
    highlights: [
      <>Collaborated with senior engineer to create and markup <B>electrical drawings</B> for midstream oil & gas infrastructure, including <B>single-line diagrams</B>, motor schematics, <B>PLC layouts</B>, and control panels for low-voltage power systems.</>,
      <>Performed <B>grounding studies</B> using <B>ETAP</B> for <B>4.16 kV</B> systems, calculating grounding requirements to mitigate electrical shock hazards.</>,
      <>Executed <B>fugitive emission studies</B> for gas process facilities to determine <B>hazardous area classifications</B> and compliance requirements.</>
    ],
    skills: [
      "ETAP",
      "Electrical Design",
      "Single Line Diagrams", 
      "Bluebeam"
    ]
  }
];

export default function ExperienceSection() {
  // Transform the data into the structure
  // expected by Aceternity's Timeline component ({title, content})
  const timelineData = experienceData.map((job) => ({
    title: job.period, // Stays sticky on the left side
    content: <ExperienceCard {...job} />,
  }));

  return (
    <section className="w-full bg-background text-foreground py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 md:mb-0">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl tracking-tight">
            Work Experience
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            A track record of using code, data, and engineering principles to deliver measurable business impact.
          </p>
        </div>

        {/* Core Aceternity Timeline Component */}
        <Timeline data={timelineData} />
      </div>
    </section>
  );
}