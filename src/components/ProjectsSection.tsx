"use client";

import React from "react";
import { FaAws } from "react-icons/fa";
import {
  SiDocker,
  SiFastapi,
  SiGooglegemini,
  SiJupyter,
  SiLanggraph,
  SiRiscv,
} from "react-icons/si";
import Highlight from "@/components/Highlight";
import ProjectsCard from "@/components/ProjectsCard";

const projectsData = [
  {
    title: "AI Task Breakdown",
    description:
      "Full-stack app using Gemini to decompose project descriptions into structured Kanban tasks with conversational modification.",
    technologies: ["Next.js", "FastAPI", "Supabase", "Gemini"],
    githubUrl: "https://github.com/SahilBacchus/ai-task-breakdown",
    liveUrl: "https://ai-task-breakdown-frontend.vercel.app/",
    imageSrc: "/images/ai-task-breakdown-image.png",
    highlights: [
      <><Highlight icon={SiGooglegemini}>Gemini</Highlight>-powered task decomposition into Kanban boards</>,
      <>Natural language chat interface for task editing</>,
      <><Highlight>~20%</Highlight> improvement in LLM output correctness via embedding validation</>,
      <>Led <Highlight>5-person Agile team</Highlight> as PM & lead developer</>,
    ],
  },
  {
    title: "StockBrief – Multi-Agent LLM Analyzer",
    description:
      "Multi-agent LLM pipeline coordinating market data, SEC filings, and news into structured equity research briefs.",
    technologies: ["LangChain", "LangGraph", "Ollama"],
    githubUrl: "https://github.com/SahilBacchus/stock-brief",
    highlights: [
      <>Multi-agent <Highlight icon={SiLanggraph}>LangGraph</Highlight> orchestration system</>,
      <>Automates SEC filings, news, and market data synthesis</>,
      <><Highlight>~80% reduction</Highlight> in manual research time</>,
    ],
  },
  {
    title: "Edge Vision CNN",
    description:
      "Edge-optimized CNN achieving high accuracy with reduced latency using depthwise separable convolutions.",
    technologies: ["PyTorch", "FastAPI", "Docker", "AWS"],
    githubUrl: "https://github.com/SahilBacchus/edge-vision-cnn",
    highlights: [
      <>MobileNet-style <Highlight>depthwise separable CNN</Highlight></>,
      <><Highlight>&gt;91%</Highlight> CIFAR-10 accuracy</>,
      <><Highlight>~6x</Highlight> inference speed improvement</>,
      <><Highlight icon={SiDocker}>Dockerized</Highlight> <Highlight icon={SiFastapi}>FastAPI</Highlight> service deployed on <Highlight icon={FaAws}>AWS EC2</Highlight></>,
    ],
  },
  {
    title: "Machine Learning in Assembly",
    description:
      "ML algorithms implemented from scratch in RISC-V assembly for deep understanding of fundamentals.",
    technologies: ["Python", "C", "RISC-V Assembly"],
    githubUrl: "https://github.com/SahilBacchus/ml-in-assembly",
    highlights: [
      <>Linear regression, gradient descent, and perceptron in <Highlight icon={SiRiscv}>RISC-V assembly</Highlight></>,
      <><Highlight icon={SiJupyter}>Jupyter notebooks</Highlight> connecting math → implementation</>,
      <>Breast cancer classification with <Highlight>92% accuracy</Highlight></>,
    ],
  },
  {
    title: "Study Buddy – Pomodoro Timer",
    description:
      "Embedded productivity device with gamified breaks designed for focus and accessibility.",
    technologies: ["MicroPython", "Embedded Systems"],
    highlights: [
      <><Highlight>Pomodoro timer</Highlight> + <Highlight>Space Invaders</Highlight>-style break game</>,
      <>Designed for <Highlight>neurodiverse students</Highlight></>,
      <>Usability tested with <Highlight>10+ users</Highlight></>,
      <>Led software + embedded hardware integration</>,
    ],
  },
  {
    title: "Flight Reservation System",
    description:
      "Java-based flight booking system with role-based access control and full CRUD functionality for flights and bookings.",
    technologies: ["Java", "Swing", "MySQL"],
    githubUrl: "https://github.com/Jibran-Som/FlightReservationSystem",
    highlights: [
      <><Highlight>Role-based access control</Highlight> for customers, agents, and admins</>,
      <>Flight search, booking management, and <Highlight>CRUD</Highlight> operations</>,
      <>Designed system architecture using <Highlight>UML diagrams</Highlight></>,
      <>Led SDLC for a <Highlight>4-person team</Highlight> with modular design principles</>,
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section className="w-full bg-background text-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="xl:max-w-5xl xl:mx-auto">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              From full-stack applications to embedded systems and ML pipelines,
              here’s what I’ve been building.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          className="
            grid gap-6
            grid-cols-1
            md:grid-cols-4
            auto-rows-[minmax(180px,auto)]
          "
        >
          {/* HERO */}
          <div className="md:col-span-2 md:row-span-2">
            <ProjectsCard {...projectsData[0]} variant="featured" />
          </div>

          {/* TOP RIGHT */}
          <div className="md:col-span-2 md:row-span-1">
            <ProjectsCard {...projectsData[1]} />
          </div>

          {/* MID LEFT */}
          <div className="md:col-span-1 md:row-span-1">
            <ProjectsCard {...projectsData[2]} />
          </div>

          {/* MID RIGHT */}
          <div className="md:col-span-1 md:row-span-1">
            <ProjectsCard {...projectsData[3]} />
          </div>

          {/* BOTTOM LEFT */}
          <div className="md:col-span-2 md:row-span-1">
            <ProjectsCard {...projectsData[4]} />
          </div>

          {/* BOTTOM RIGHT */}
          <div className="md:col-span-2 md:row-span-1">
            <ProjectsCard {...projectsData[5]} />
          </div>
        </div>
      </div>
    </section>
  );
}
