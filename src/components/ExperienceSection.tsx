import React from "react";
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
import Highlight from "@/components/Highlight";
import ExperienceCard from "./ExperienceCard";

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
      <>Built a multi-cluster IIoT testbed with <Highlight icon={SiMqtt}>MQTT</Highlight>-based sensor communication, <Highlight icon={SiRaspberrypi}>Raspberry Pi</Highlight> data aggregation, and <Highlight icon={SiNvidia}>Jetson Nano</Highlight> edge servers running <Highlight icon={SiFastapi}>FastAPI</Highlight> to automate synchronized dataset collection for <Highlight>AI-based threat detection</Highlight>.</>,
      <>Developed a configurable <Highlight>DoS/DDoS cyberattack</Highlight> simulation pipeline supporting <Highlight>ICMP</Highlight> and <Highlight>TCP SYN flood</Highlight> scenarios, with adjustable traffic rates and IP spoofing.</>,
      <>Deployed a containerized network monitoring stack using <Highlight>Zeek</Highlight>, <Highlight>Suricata</Highlight>, and <Highlight icon={SiWireshark}>Wireshark</Highlight> on <Highlight icon={SiLinux}>embedded Linux</Highlight> hardware to analyze port-mirrored traffic.</>,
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
      <>Architected and deployed a production <Highlight icon={SiNextdotjs}>Next.js</Highlight> web application using <Highlight icon={SiTypescript}>TypeScript</Highlight> and <Highlight icon={SiReact}>React Server Components</Highlight>, developing reusable frontend components, backend serverless workflows, and deployment configurations.</>,
      <>Engineered a secure lead generation pipeline integrating <Highlight icon={SiCloudflare}>Cloudflare Turnstile</Highlight>, server-side <Highlight icon={SiZod}>Zod</Highlight> validation, and transactional email APIs to ensure reliable user input processing while preventing automated spam with zero friction.</>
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
      <>Spearheaded creation of an <Highlight>XGBoost</Highlight> market predictor trained on <Highlight>60M+ data points</Highlight> to optimize limit order pricing.</>,
      <>Managed a <Highlight>diversified equity portfolio</Highlight>, identifying short-term market mispricing opportunities during periods of elevated volatility.</>,
      <>Identified tax-saving opportunities resulting in annual savings <Highlight>exceeding $10,000</Highlight>.</>,
      <>Automated portfolio allocation workflows with custom software, reducing manual processing time by <Highlight>over 65%</Highlight>.</>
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
      <>Collaborated with senior engineer to create and markup <Highlight>electrical drawings</Highlight> for midstream oil & gas infrastructure, including <Highlight>single-line diagrams</Highlight>, motor schematics, <Highlight>PLC layouts</Highlight>, and control panels for low-voltage power systems.</>,
      <>Performed <Highlight>grounding studies</Highlight> using <Highlight>ETAP</Highlight> for <Highlight>4.16 kV</Highlight> systems, calculating grounding requirements to mitigate electrical shock hazards.</>,
      <>Executed <Highlight>fugitive emission studies</Highlight> for gas process facilities to determine <Highlight>hazardous area classifications</Highlight> and compliance requirements.</>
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