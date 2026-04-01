export const projects = [
  {
    id: 1,
    title: "CyberShell-Studio",
    subtitle: "Security Assessment Toolkit",
    description: "Modular Bash-based toolkit automating reconnaissance, subnet enumeration, and port scanning aligned with PTES methodology.",
    details: [
      "Reduced manual reconnaissance effort by 60%",
      "Automated vulnerability discovery workflow",
      "Integrated standardized reporting system"
    ],
    tech: ["Bash", "Security", "Automation", "Linux"],
    github: "https://github.com/angel71004/CyberShell-Studio",
    type: "Cybersecurity Tool"
  },
  {
    id: 2,
    title: "Linux Security Audit Tool",
    subtitle: "Misconfiguration Assessment",
    description: "Automated Linux auditing tool detecting misconfigurations and privilege escalation vulnerabilities.",
    details: [
      "25+ CIS benchmark checks",
      "CVSS-based remediation reports",
      "Risk mitigation automation"
    ],
    tech: ["Linux", "Security", "Audit", "Bash"],
    github: "https://github.com/angel71004/Linux-Security-Audit-Tool",
    type: "Security Tool"
  },
  {
    id: 3,
    title: "File Integrity Monitor",
    subtitle: "Host Intrusion Detection System",
    description: "SHA256-based system monitoring critical system files for unauthorized changes.",
    details: [
      "Monitored 500+ system files",
      "Real-time integrity tracking",
      "Supports incident response"
    ],
    tech: ["Python", "Security", "HIDS"],
    github: "https://github.com/angel71004/Linux-File-Integrity-Monitor",
    type: "Security System"
  },
  {
    id: 4,
    title: "SSH Log Analyzer",
    subtitle: "Brute Force Detection Tool",
    description: "Automated log analyzer detecting brute-force attacks from SSH logs.",
    details: [
      "Processed 10,000+ logs",
      "IP frequency tracking",
      "SOC-style alert generation"
    ],
    tech: ["Python", "Logs", "Security", "SOC"],
    github: "https://github.com/angel71004/Linux-SSH-Log-Analyzer",
    type: "Threat Detection"
  }
];

export const portfolioData = {
  build: {
    langs: ["Python", "Java", "C"],
    front: ["React"],
    back: ["REST APIs"],
    security: ["Penetration Testing", "Network Security", "OWASP"],
    data: ["MongoDB"],
    tools: ["Git", "Docker", "Wireshark", "Metasploit"],
    deploy: ["Linux", "AWS"]
  },

  culture: {
    focus: ["Cyber Security", "Ethical Hacking", "Red Teaming"],
    learn: ["Pentesting", "Networking", "System Security"],
    read: ["Security Reports", "Case Studies", "OWASP Docs"],
    build: ["Security Tools", "Automation Scripts"],
    mindset: ["Think like attacker", "Defend smart"],
    city: "Kannur",
    now: "Learning. Building. Breaking. Fixing."
  }
};
