'use client';

import React, { useState } from 'react';

interface SelectedProgram {
  duration: string;
  program: string;
  price: string;
}

const HERO_HIGHLIGHTS = [
  {
    title: 'Expert Mentors',
    subtitle: 'Learn from industry professionals',
    borderHover: 'hover:border-blue-200',
    iconBg: 'bg-blue-100/80 text-[#2563eb]',
    iconPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
  {
    title: 'Real Projects',
    subtitle: 'Work on live projects and case studies',
    borderHover: 'hover:border-emerald-200',
    iconBg: 'bg-emerald-100/80 text-emerald-600',
    iconPath:
      'M21 13.25V18a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-4.75M21 13.25V9a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9v4.25M21 13.25H3M12 3.75v3',
  },
  {
    title: 'Certification',
    subtitle: 'Earn certificates upon completion',
    borderHover: 'hover:border-amber-200',
    iconBg: 'bg-amber-100/80 text-amber-600',
    iconPath:
      'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    title: 'Job Opportunities',
    subtitle: 'Get Placement and Job Offers.',
    borderHover: 'hover:border-rose-200',
    iconBg: 'bg-rose-100/80 text-rose-600',
    iconPath:
      'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
];

const DURATION_CARDS = [
  {
    days: '45',
    duration: '45 Days',
    program: 'LaunchPad Training',
    price: '₹3500',
    color: '#00b979',
    iconBg: 'bg-emerald-50 text-[#00b979] border-emerald-100/60',
  },
  {
    days: '60',
    duration: '60 Days',
    program: 'Intensive Skill Builder',
    price: '₹5000',
    color: '#4f46e5',
    iconBg: 'bg-indigo-50 text-[#4f46e5] border-indigo-100/60',
  },
  {
    days: '90',
    duration: '90 Days',
    program: 'Proficiency Bootcamp',
    price: '₹7000',
    color: '#ea580c',
    iconBg: 'bg-orange-50 text-[#ea580c] border-orange-100/60',
  },
  {
    days: '180',
    duration: '180 Days',
    program: 'Max Program',
    price: '₹9999',
    color: '#ef4444',
    iconBg: 'bg-red-50 text-[#ef4444] border-red-100/60',
  },
];

const IT_CS_TRACKS = [
  {
    title: 'Web Development',
    hoverBorder: 'hover:border-blue-300',
    iconBg: 'bg-blue-50 text-blue-500',
    barColor: 'bg-blue-500',
    iconPath:
      'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
  },
  {
    title: 'App Development',
    hoverBorder: 'hover:border-purple-300',
    iconBg: 'bg-purple-50 text-purple-500',
    barColor: 'bg-purple-500',
    iconPath: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
  },
  {
    title: 'AI Intelligence',
    hoverBorder: 'hover:border-emerald-300',
    iconBg: 'bg-emerald-50 text-emerald-500',
    barColor: 'bg-emerald-500',
    iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Machine Learning',
    hoverBorder: 'hover:border-orange-300',
    iconBg: 'bg-orange-50 text-orange-500',
    barColor: 'bg-orange-500',
    iconPath:
      'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
  },
  {
    title: 'Data Science',
    hoverBorder: 'hover:border-indigo-300',
    iconBg: 'bg-indigo-50 text-indigo-500',
    barColor: 'bg-indigo-500',
    iconPath:
      'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
  },
  {
    title: 'DevOps',
    hoverBorder: 'hover:border-pink-300',
    iconBg: 'bg-pink-50 text-pink-500',
    barColor: 'bg-pink-500',
    iconPath:
      'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  },
  {
    title: 'Data Analyst',
    hoverBorder: 'hover:border-teal-300',
    iconBg: 'bg-teal-50 text-teal-500',
    barColor: 'bg-teal-500',
    iconPath:
      'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
  {
    title: 'Graphic Design',
    hoverBorder: 'hover:border-fuchsia-300',
    iconBg: 'bg-fuchsia-50 text-fuchsia-500',
    barColor: 'bg-fuchsia-500',
    iconPath:
      'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
  },
  {
    title: 'Digital Marketing',
    hoverBorder: 'hover:border-amber-300',
    iconBg: 'bg-amber-50 text-amber-500',
    barColor: 'bg-amber-500',
    iconPath:
      'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z',
  },
  {
    title: 'Java Full Stack Development',
    hoverBorder: 'hover:border-sky-300',
    iconBg: 'bg-sky-50 text-sky-500',
    barColor: 'bg-sky-500',
    compact: true,
    iconPath: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  },
  {
    title: 'Cyber Security',
    hoverBorder: 'hover:border-blue-400',
    iconBg: 'bg-blue-50 text-blue-600',
    barColor: 'bg-blue-600',
    iconPath:
      'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
];

const BFSI_ITEMS = [
  {
    title: 'BFSI',
    subtitle: 'Banking & Finance',
    duration: '60 Days',
    program: 'BFSI Domain',
    price: '₹5000',
    iconBg: 'bg-purple-50 text-purple-600',
    iconPath:
      'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  {
    title: 'FINTECH',
    subtitle: 'Financial Technology',
    duration: '60 Days',
    program: 'FINTECH Track',
    price: '₹5000',
    iconBg: 'bg-amber-50 text-amber-600',
    iconPath:
      'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'RISK ANALYST',
    subtitle: 'Financial Risk Analyst',
    duration: '60 Days',
    program: 'Risk Analyst Track',
    price: '₹5000',
    iconBg: 'bg-red-50 text-red-500',
    iconPath: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  },
];

const CAREER_TRACK_ITEMS = [
  {
    title: 'SOFT SKILLS',
    subtitle: 'Communication & Branding',
    duration: '45 Days',
    program: 'Soft Skills Track',
    price: '₹3500',
    iconBg: 'bg-emerald-50 text-emerald-600',
    iconPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  },
  {
    title: 'INTERVIEW PREP',
    subtitle: 'Aptitude & Mock Interviews',
    duration: '60 Days',
    program: 'Interview Prep Track',
    price: '₹5000',
    iconBg: 'bg-blue-50 text-blue-600',
    iconPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
];

const PACKAGE_FEATURES = [
  'Certificate of Completion',
  'Soft Skill Training',
  'Resume Building',
  'Report Preparation',
  'Goodies',
  'Viva Preparation',
  'Interview Preparation',
  'MCQ Interview',
  'PPO Offers',
];

const PACKAGES = [
  {
    price: '₹3500',
    title: 'LAUNCHPAD TRAINING',
    program: 'LaunchPad Training',
    duration: '45 Days',
    color: '#00b979',
    iconBg: 'bg-emerald-50 text-[#00b979] border-emerald-100/60',
    checkBg: 'bg-emerald-50 text-[#00b979]',
    titleColor: 'text-[#00b979]',
    iconPath:
      'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    included: [true, true, true, false, false, false, false, false, false],
  },
  {
    price: '₹5000',
    title: 'INTENSIVE SKILL BUILDER',
    program: 'Intensive Skill Builder',
    duration: '60 Days',
    color: '#4f46e5',
    iconBg: 'bg-indigo-50 text-[#4f46e5] border-indigo-100/60',
    checkBg: 'bg-indigo-50 text-[#4f46e5]',
    titleColor: 'text-[#4f46e5]',
    iconPath:
      'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
    included: [true, true, true, true, false, true, false, false, false],
  },
  {
    price: '₹7000',
    title: 'PROFICIENCY BOOTCAMP',
    program: 'Proficiency Bootcamp',
    duration: '90 Days',
    color: '#ea580c',
    iconBg: 'bg-orange-50 text-[#ea580c] border-orange-100/60',
    checkBg: 'bg-orange-50 text-[#ea580c]',
    titleColor: 'text-[#ea580c]',
    iconPath:
      'M21 13.25V18a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-4.75M21 13.25V9a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9v4.25M21 13.25H3M12 3.75v3',
    included: [true, true, true, true, true, true, true, false, false],
  },
  {
    price: '₹9999',
    title: 'MAX PROGRAM',
    program: 'Max Program',
    duration: '180 Days',
    color: '#2563eb',
    featured: true,
    iconBg: 'bg-blue-50 text-[#2563eb] border-blue-100/60',
    checkBg: 'bg-blue-50 text-[#2563eb]',
    titleColor: 'text-[#2563eb]',
    iconPath:
      'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
    included: [true, true, true, true, true, true, true, true, true],
  },
];

const DELIVERABLES = [
  {
    title: 'JOINING LETTER',
    maxWidth: 'max-w-[130px]',
    circleClass: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    barClass: 'bg-emerald-400',
    iconPath:
      'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    title: 'LETTER OF CERTIFICATION',
    maxWidth: 'max-w-[150px]',
    circleClass: 'bg-purple-50 border-purple-100 text-purple-600',
    barClass: 'bg-purple-400',
    iconPath:
      'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    title: 'MAJOR PROJECT',
    maxWidth: 'max-w-[130px]',
    circleClass: 'bg-orange-50 border-orange-100 text-orange-500',
    barClass: 'bg-orange-400',
    iconPath: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  },
  {
    title: 'PROJECT REPORT',
    maxWidth: 'max-w-[130px]',
    circleClass: 'bg-blue-50 border-blue-100 text-blue-500',
    barClass: 'bg-blue-400',
    iconPath:
      'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    title: 'VIVA QUESTION',
    maxWidth: 'max-w-[130px]',
    circleClass: 'bg-rose-50 border-rose-100 text-rose-500',
    barClass: 'bg-rose-400',
    iconPath:
      'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
];

const TRUST_BADGES = [
  {
    title: '10k+ Trusted',
    desc: 'Students trained & placed across top companies.',
    iconPath:
      'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'Recognized',
    desc: 'Industry recognized credentials & certificates.',
    iconPath:
      'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  },
  {
    title: 'Supportive',
    desc: 'Guidance and 1-on-1 support at every step.',
    iconPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  },
  {
    title: '100% Secure',
    desc: 'Verified and official Internship process.',
    iconPath:
      'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
];

export function InternshipClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<SelectedProgram>({
    duration: '',
    program: '',
    price: '',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [domain, setDomain] = useState('Web Development');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const openApplyModal = (duration: string, program: string, price: string) => {
    setSelected({ duration, program, price });
    setStatus(null);
    setModalOpen(true);
  };

  const closeApplyModal = () => {
    setModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          message: `Internship Application for [${selected.program}] - Duration: ${selected.duration}, Fee: ${selected.price}. Domain Interested: ${domain}`,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus({
          type: 'success',
          text: 'Application Submitted Successfully! Our HR team will reach out shortly.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setDomain('Web Development');
        setTimeout(() => {
          setModalOpen(false);
          setStatus(null);
        }, 3000);
      } else {
        setStatus({
          type: 'error',
          text: data.error || 'Failed to submit application. Please try again.',
        });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please check connection.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-white pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-blue-50/60 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-amber-50/60 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-50/80 px-3.5 py-1.5 rounded-full border border-blue-100/80">
                <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563eb]">
                  ONLINE SUMMER INTERNSHIP 2024
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.12] font-outfit tracking-tight">
                Kickstart Your <br className="hidden sm:inline" />
                <span className="bg-gradient-to-br from-[#0f2d59] to-[#ffb700] bg-clip-text text-transparent">
                  Career Journey.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-xl">
                Get practical training, real industry exposure, and valuable internship experience
                to boost your skills and career opportunities.
              </p>

              {/* 4 Key Highlights Grid (2x2) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className={`flex items-center space-x-3.5 bg-slate-50/90 p-4 rounded-2xl border border-slate-100 ${item.borderHover} hover:bg-white transition-all shadow-sm group`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={item.iconPath}
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Hero Illustration Banner */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-lg">
                <div>
                  <img
                    src="/images/internship-hero.png"
                    alt="Kickstart Your Career Journey"
                    className="w-full h-auto rounded-2xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: INTERNSHIP DURATION ==================== */}
      <section className="py-16 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-1">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-slate-700 block">
              INTERNSHIP DURATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
              Choose Your Training Timeline
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {DURATION_CARDS.map((card) => (
              <div
                key={card.duration}
                className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center justify-between group"
              >
                <div className="w-full flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center mb-5 border group-hover:scale-110 transition-transform`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="flex items-baseline justify-center space-x-1.5 mb-1">
                    <span className="text-4xl font-black text-slate-900 font-outfit">
                      {card.days}
                    </span>
                    <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                      DAYS
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 mb-8">{card.program}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openApplyModal(card.duration, card.program, card.price)}
                  className="w-full text-white font-extrabold text-xs tracking-widest uppercase py-4 rounded-2xl transition-all shadow-md hover:shadow-lg cursor-pointer"
                  style={{ backgroundColor: card.color }}
                >
                  APPLY NOW
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: SPECIALIZED PATHS ==================== */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#2563eb] block">
              SPECIALIZED PATHS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
              Choose Your <span className="text-[#2563eb]">Career Track</span>
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-normal">
              Select a domain path that aligns with your passion and start building industry-ready
              skills today.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: IT / CS DOMAIN */}
            <div className="lg:col-span-7 bg-slate-50/80 rounded-3xl p-6 border border-slate-100">
              <div className="flex items-center space-x-2.5 mb-6">
                <span className="w-8 h-8 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm">
                  💻
                </span>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">
                  IT / CS DOMAIN
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {IT_CS_TRACKS.map((track) => (
                  <div
                    key={track.title}
                    className={`bg-white rounded-2xl p-4 border border-slate-100 shadow-sm text-center flex flex-col items-center justify-center ${track.hoverBorder} hover:shadow-md transition-all group`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${track.iconBg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={track.iconPath}
                        />
                      </svg>
                    </div>
                    <h4
                      className={
                        track.compact
                          ? 'text-[11px] font-bold text-slate-800 leading-tight'
                          : 'text-xs font-bold text-slate-800'
                      }
                    >
                      {track.title}
                    </h4>
                    <div className={`w-6 h-[2px] ${track.barColor} rounded-full mt-2.5`} />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: BFSI DOMAIN & CAREER TRACKS */}
            <div className="lg:col-span-5 space-y-6">
              {/* BFSI DOMAIN CONTAINER */}
              <div className="bg-amber-50/50 rounded-3xl p-6 border border-amber-100/70">
                <div className="flex items-center space-x-2.5 mb-5">
                  <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-sm">
                    🏦
                  </span>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">
                    BFSI DOMAIN
                  </h3>
                </div>

                <div className="space-y-3">
                  {BFSI_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      onClick={() => openApplyModal(item.duration, item.program, item.price)}
                      className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between hover:border-amber-300 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex items-center space-x-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d={item.iconPath}
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{item.title}</h4>
                          <p className="text-[11px] text-slate-400">{item.subtitle}</p>
                        </div>
                      </div>
                      <svg
                        className="w-4 h-4 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* CAREER TRACKS CONTAINER */}
              <div className="bg-indigo-50/50 rounded-3xl p-6 border border-indigo-100/70">
                <div className="flex items-center space-x-2.5 mb-5">
                  <span className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm">
                    🚀
                  </span>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">
                    CAREER TRACKS
                  </h3>
                </div>

                <div className="space-y-3">
                  {CAREER_TRACK_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      onClick={() => openApplyModal(item.duration, item.program, item.price)}
                      className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex items-center space-x-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d={item.iconPath}
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{item.title}</h4>
                          <p className="text-[11px] text-slate-400">{item.subtitle}</p>
                        </div>
                      </div>
                      <svg
                        className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: INTERNSHIP PACKAGES ==================== */}
      <section className="py-16 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-1.5 h-6 bg-[#2563eb] rounded-full" />
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-900">
              INTERNSHIP PACKAGES
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.price}
                className={`bg-white rounded-3xl p-7 flex flex-col justify-between relative group transition-all duration-300 hover:-translate-y-1.5 ${
                  pkg.featured
                    ? 'border-2 border-blue-500/30 shadow-md hover:shadow-2xl'
                    : 'border border-slate-100 shadow-sm hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl ${pkg.iconBg} flex items-center justify-center shrink-0 border`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={pkg.iconPath}
                        />
                      </svg>
                    </div>
                    <div className="text-4xl font-black text-slate-900 font-outfit tracking-tight">
                      {pkg.price}
                    </div>
                  </div>
                  <h4 className={`text-xs font-extrabold ${pkg.titleColor} mb-6 uppercase tracking-wider`}>
                    {pkg.title}
                  </h4>

                  <ul className="space-y-3.5 text-xs mb-8">
                    {PACKAGE_FEATURES.map((feature, idx) => {
                      const isIncluded = pkg.included[idx];
                      return (
                        <li
                          key={feature}
                          className={`flex items-center space-x-3 ${
                            isIncluded
                              ? pkg.featured
                                ? 'text-slate-900 font-semibold'
                                : 'text-slate-800 font-semibold'
                              : 'text-slate-400'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 ${
                              isIncluded ? pkg.checkBg : 'bg-slate-50 text-slate-300'
                            }`}
                          >
                            {isIncluded ? '✓' : '✕'}
                          </span>
                          <span>{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openApplyModal(pkg.duration, pkg.program, pkg.price)}
                  className="w-full text-white font-extrabold text-xs uppercase tracking-widest py-4 rounded-2xl transition-all shadow-md hover:shadow-lg cursor-pointer"
                  style={{ backgroundColor: pkg.color }}
                >
                  APPLY NOW
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: WHAT YOU WILL GET ==================== */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-slate-800 flex items-center justify-center space-x-2">
              <span className="text-[#2563eb]">✦</span>
              <span>WHAT YOU WILL GET</span>
              <span className="text-[#2563eb]">✦</span>
            </span>
          </div>

          <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-12 lg:gap-16">
            {DELIVERABLES.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center ${item.maxWidth} group cursor-default`}
              >
                <div
                  className={`w-[72px] h-[72px] rounded-full border ${item.circleClass} flex items-center justify-center mb-3.5 shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all`}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d={item.iconPath}
                    />
                  </svg>
                </div>
                <h4 className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wider leading-tight">
                  {item.title}
                </h4>
                <div className={`w-4 h-[2px] ${item.barClass} rounded-full mt-2`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 6: TRUST BADGES ==================== */}
      <section className="py-12 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.title}
                className="flex items-start space-x-3.5 p-3 bg-white rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-[18px] h-[18px]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={badge.iconPath}
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{badge.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-tight">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== APPLICATION MODAL ==================== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative transition-transform duration-300">
            <button
              type="button"
              onClick={closeApplyModal}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-2"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb] block mb-1">
                INTERNSHIP REGISTRATION
              </span>
              <h3 className="text-2xl font-black text-slate-900 font-outfit">
                Apply For Internship
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Enrolling for {selected.program} ({selected.duration}) - {selected.price}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563eb] focus:bg-white transition-all outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563eb] focus:bg-white transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563eb] focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  College / University *
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. RTU / MNIT / Amity"
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563eb] focus:bg-white transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Domain Preference
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563eb] focus:bg-white transition-all outline-none"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="App Development">App Development</option>
                  <option value="AI Intelligence & Machine Learning">
                    AI Intelligence &amp; Machine Learning
                  </option>
                  <option value="Data Science & Analytics">Data Science &amp; Analytics</option>
                  <option value="DevOps & Cloud">DevOps &amp; Cloud Engineering</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="BFSI / Fintech">BFSI &amp; Fintech</option>
                  <option value="Graphic Design & Marketing">
                    Graphic Design &amp; Digital Marketing
                  </option>
                </select>
              </div>

              {status && (
                <div
                  className={`text-xs text-center font-bold p-3 rounded-xl ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-red-50 text-red-600'
                  }`}
                >
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md mt-2 cursor-pointer disabled:opacity-70"
              >
                {submitting ? 'Submitting...' : 'SUBMIT APPLICATION'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
