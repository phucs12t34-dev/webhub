/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  ExternalLink, 
  Bookmark, 
  BookmarkCheck, 
  Grid, 
  List, 
  Sparkles, 
  Bot, 
  Layers, 
  Award, 
  X, 
  Share2, 
  Copy, 
  Check, 
  Sun, 
  Moon,
  Cpu,
  Zap,
  Flame,
  Star,
  Radio
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Project {
  id: number;
  name: string;
  title: string;
  url: string;
  category: string;
  description: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Mã Kim Oanh",
    title: "Mô hình Robot Tự hành 3D",
    url: "https://m-h-nh-robot-t-h-nh-3d.ai.studio",
    category: "3D Simulation",
    description: "Mô phỏng hệ thống robot tự hành 3D với khả năng định vị và di chuyển thông minh.",
    tags: ["3D", "Autonomous", "Robot"]
  },
  {
    id: 2,
    name: "Nguyễn Tuấn",
    title: "Mô phỏng Robot JetBot 3D Siêu Thực Tế",
    url: "https://m-ph-ng-robot-jetbot-3d-si-u-th-c-t.ai.studio",
    category: "JetBot",
    description: "Trải nghiệm mô phỏng JetBot chân thực với vật lý học và môi trường không gian ảo chi tiết.",
    tags: ["JetBot", "Physics", "Real-time"]
  },
  {
    id: 3,
    name: "Lê Tấn Lộc",
    title: "CS2N Rover Proving Ground & Badge",
    url: "https://cs2n-rover-proving-ground-badge-3223.ai.studio",
    category: "Advanced Lab",
    description: "Sân chơi kiểm định CS2N Rover tích hợp hệ thống huy hiệu và bài tập thực hành robotics.",
    tags: ["CS2N", "Rover", "Badge"]
  },
  {
    id: 4,
    name: "Đào Nhựt Duy",
    title: "STEM Autonomous Robot 3D Assembly Simulation",
    url: "https://stem-autonomous-robot-3d-assembly-simulation-stud.ai.studio/",
    category: "3D Simulation",
    description: "Phòng lab lắp ráp và mô phỏng robot STEM tự hành dạng 3D tương tác cao.",
    tags: ["STEM", "Assembly", "3D Lab"]
  },
  {
    id: 5,
    name: "Trương Hiếu Trọng",
    title: "Cấu tạo & Mô phỏng Robot Thông Minh",
    url: "https://cautaobotaicuahieutrong.ai.studio/",
    category: "Robotics",
    description: "Khám phá chi tiết cấu tạo cơ khí và mạch điều khiển của robot thông minh thế hệ mới.",
    tags: ["Anatomy", "Hardware", "Smart"]
  },
  {
    id: 6,
    name: "Nguyễn Khánh Băng",
    title: "ROS 2 Robot Simulator & Control Center",
    url: "https://ros-2-robot-simulator.ai.studio/",
    category: "Advanced Lab",
    description: "Trung tâm điều khiển và mô phỏng robot chuẩn ROS 2 trên nền tảng web hiện đại.",
    tags: ["ROS 2", "Control", "Simulator"]
  },
  {
    id: 7,
    name: "Nguyễn Đăng Khôi",
    title: "Mô hình Robot Thông minh 3D & Phân tích Linh kiện",
    url: "https://m-h-nh-robot-th-ng-minh-3d-ph-n-t-ch-linh-ki-n.ai.studio",
    category: "JetBot",
    description: "Mô hình phân tích sâu linh kiện điện tử và cấu trúc phần cứng robot 3D thông minh.",
    tags: ["Components", "Analysis", "3D"]
  },
  {
    id: 8,
    name: "Đồng Gia Bảo",
    title: "Mô phỏng JetBot CMU Lớp 10A",
    url: "https://m-ph-ng-jetbot-cmu-l-p-10a.ai.studio",
    category: "JetBot",
    description: "Sản phẩm thực hành mô phỏng JetBot của học sinh lớp 10A chương trình CMU.",
    tags: ["CMU", "Class 10A", "JetBot"]
  },
  {
    id: 9,
    name: "Phùng Hiểu Đông",
    title: "Robot JetBot Vũ Trụ & Tự Hành 3D",
    url: "https://robot-jetbot-u-tr-ng-robot-t-h-nh-3d.ai.studio",
    category: "3D Simulation",
    description: "Khám phá robot tự hành JetBot trong môi trường giả lập không gian vũ trụ 3D.",
    tags: ["Space", "Autonomous", "3D"]
  },
  {
    id: 10,
    name: "Trần Hồng Thắm",
    title: "JetBot Robotics Laboratory Studio",
    url: "https://robotcuahongtham.ai.studio",
    category: "Robotics",
    description: "Phòng thí nghiệm robotics ảo cá nhân với các bài toán điều khiển JetBot trực quan.",
    tags: ["Laboratory", "Studio", "JetBot"]
  },
  {
    id: 11,
    name: "Hồ Mạnh Đoàn",
    title: "JetBox 3D Simulator & Control Suite",
    url: "https://jetbox-3d-simulator.ai.studio",
    category: "JetBot",
    description: "Hệ thống mô phỏng JetBox 3D với giao diện điều khiển phần cứng và camera feed.",
    tags: ["JetBox", "Simulator", "Suite"]
  },
  {
    id: 12,
    name: "Lê Văn Quốc An",
    title: "JetBot Lab 3D Robotics Explorer",
    url: "https://jetbot-lab-3d-robotics-explorer.ai.studio",
    category: "Advanced Lab",
    description: "Trình duyệt không gian 3D khám phá các tính năng nâng cao của JetBot Lab.",
    tags: ["Explorer", "Advanced", "Lab"]
  },
  {
    id: 13,
    name: "Võ Lê Tường Vy",
    title: "JetBot 3D Creative Studio",
    url: "https://jetbot-3d-studio.ai.studio",
    category: "3D Simulation",
    description: "Studio sáng tạo và mô phỏng tương tác JetBot 3D với thiết kế đồ họa tinh tế.",
    tags: ["Creative", "Studio", "3D"]
  },
  {
    id: 14,
    name: "Đỗ Thanh Lộc",
    title: "Mô phỏng JetBot 3D CMU Lớp 10A",
    url: "https://m-ph-ng-jetbot-3d-cmu-l-p-10a.ai.studio",
    category: "JetBot",
    description: "Dự án mô phỏng JetBot 3D phục vụ học tập và thực hành công nghệ CMU.",
    tags: ["CMU", "Education", "3D"]
  },
  {
    id: 15,
    name: "Trang Hữu Tấn",
    title: "JetBot Lunar Explorer & Base Camp",
    url: "https://jetbot-lunar-explorer-h-u-t-n.ai.studio",
    category: "3D Simulation",
    description: "Nhiệm vụ thám hiểm mặt trăng cùng JetBot Lunar Explorer trên bề mặt 3D.",
    tags: ["Lunar", "Explorer", "Space"]
  },
  {
    id: 16,
    name: "Nguyễn Gia Minh",
    title: "Mô phỏng Robot JetBot CMU & Phân tích Linh kiện",
    url: "https://m-ph-ng-robot-jetbot-cmu-3d-ph-n-t-ch-linh-ki-n.ai.studio",
    category: "JetBot",
    description: "Mô phỏng chi tiết cấu trúc phần cứng JetBot CMU và phân tích từng linh kiện điện tử.",
    tags: ["CMU", "Hardware", "Analysis"]
  },
  {
    id: 17,
    name: "Lê Vĩnh Khang",
    title: "Mô phỏng JetBot KhangLe Production",
    url: "https://mo-phong-jetbot-khangle.vercel.app/",
    category: "3D Simulation",
    description: "Ứng dụng mô phỏng JetBot độc lập với hiệu năng cao và giao diện tối ưu.",
    tags: ["Vercel", "Production", "JetBot"]
  },
  {
    id: 18,
    name: "Lý Quốc Nhân",
    title: "JetBot AprilTag 3D Vision & Tracking",
    url: "https://jetbot-apriltag-3d.ai.studio",
    category: "Advanced Lab",
    description: "Mô phỏng hệ thống thị giác máy tính AprilTag và định vị không gian 3D cho JetBot.",
    tags: ["AprilTag", "Vision", "Tracking"]
  },
  {
    id: 19,
    name: "Đặng Gia Hân",
    title: "JetBot GH Interactive 3D Lab",
    url: "https://jetbot-gh.ai.studio",
    category: "Robotics",
    description: "Phòng thí nghiệm tương tác 3D trực quan dành riêng cho nghiên cứu JetBot.",
    tags: ["Interactive", "Lab", "GH"]
  },
  {
    id: 20,
    name: "Nguyễn Thanh Phúc",
    title: "JetBot Nano 3D Studio & Nightfall Lab",
    url: "https://jetbot-nano-3d-studio-nightfall-lab.ai.studio/",
    category: "Advanced Lab",
    description: "Studio 3D JetBot Nano với chế độ ánh sáng ban đêm và giả lập cảm biến cao cấp.",
    tags: ["Nano", "Nightfall", "Studio"]
  },
  {
    id: 21,
    name: "Trần Phước Thịnh",
    title: "JetBot Explorer Vercel Production",
    url: "https://jetbotexplorer.vercel.app/",
    category: "3D Simulation",
    description: "Ứng dụng JetBot Explorer triển khai trên nền tảng Vercel với hiệu năng tối ưu.",
    tags: ["Vercel", "Explorer", "Production"]
  },
  {
    id: 22,
    name: "Lê Tuyết Mỵ",
    title: "RoboSim 2 Differential Drive ROS 2 Simulator",
    url: "https://robosim-2-differential-drive-ros-2-simulator.ai.studio",
    category: "Advanced Lab",
    description: "Mô phỏng xe đẩy vi sai (Differential Drive) chuẩn ROS 2 trên RoboSim 2.",
    tags: ["ROS 2", "Differential Drive", "Simulator"]
  },
  {
    id: 23,
    name: "Trần Thị Minh Hân",
    title: "UIA Robotics Application & Studio",
    url: "https://uia-ten.vercel.app/",
    category: "Robotics",
    description: "Ứng dụng robotics tích hợp giao diện điều khiển hiện đại UIA Studio trên Vercel.",
    tags: ["UIA", "Vercel", "Studio"]
  }
];

// Vibrant multi-color random gradients for project thumbnails
const GRADIENT_PALETTES = [
  "from-indigo-900 via-purple-900 to-pink-900",
  "from-blue-950 via-cyan-900 to-indigo-900",
  "from-emerald-950 via-teal-900 to-cyan-900",
  "from-purple-950 via-fuchsia-900 to-rose-900",
  "from-violet-950 via-indigo-900 to-blue-950",
  "from-amber-950 via-purple-900 to-indigo-950",
  "from-cyan-950 via-blue-900 to-fuchsia-950",
  "from-teal-950 via-emerald-900 to-blue-950",
  "from-rose-950 via-purple-900 to-indigo-900",
  "from-indigo-950 via-cyan-900 to-fuchsia-900",
  "from-fuchsia-950 via-rose-900 to-amber-950",
  "from-violet-950 via-fuchsia-900 to-cyan-900"
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'number' | 'name'>('number');
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  // Canvas ref for animated cyber matrix background
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.3
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = darkMode ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.07)';
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = darkMode ? `rgba(129, 140, 248, ${p.alpha})` : `rgba(79, 70, 229, ${p.alpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.strokeStyle = darkMode ? `rgba(139, 92, 246, ${0.15 * (1 - dist / 120)})` : `rgba(79, 70, 229, ${0.1 * (1 - dist / 120)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  // Load bookmarks & theme from localStorage
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('jetbot_hub_bookmarks');
    if (savedBookmarks) {
      try { setBookmarks(JSON.parse(savedBookmarks)); } catch (e) {}
    }
    const savedTheme = localStorage.getItem('jetbot_hub_theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('jetbot_hub_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('jetbot_hub_theme', 'light');
    }
  };

  const toggleBookmark = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newBookmarks = bookmarks.includes(id)
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id];
    setBookmarks(newBookmarks);
    localStorage.setItem('jetbot_hub_bookmarks', JSON.stringify(newBookmarks));
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'number') return a.id - b.id;
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, sortBy]);

  const copyToClipboard = (url: string, id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openRandomProject = () => {
    if (PROJECTS.length === 0) return;
    const randomProj = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    window.open(randomProj.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden transition-colors duration-300 ${darkMode ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Animated Canvas Matrix Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 opacity-70" />

      {/* Cyber Glowing Orbs */}
      <div className={`absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full blur-[160px] pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-indigo-600/20' : 'bg-indigo-400/25'}`} />
      <div className={`absolute top-1/3 right-10 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-violet-600/20' : 'bg-purple-400/20'}`} />
      <div className={`absolute bottom-10 left-10 w-[650px] h-[650px] rounded-full blur-[180px] pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-fuchsia-600/15' : 'bg-pink-400/15'}`} />

      {/* Top Live Telemetry Ticker Bar */}
      <div className={`relative z-50 backdrop-blur-md border-b px-4 py-1.5 text-[11px] font-mono flex items-center justify-between transition-colors duration-300 ${darkMode ? 'bg-indigo-950/80 border-indigo-500/20 text-indigo-300' : 'bg-indigo-100/90 border-indigo-300/60 text-indigo-800'}`}>
        <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
            ONLINE // CLUSTER 23 ACTIVE
          </span>
          <span className={darkMode ? 'text-indigo-500' : 'text-indigo-300'}>|</span>
          <span>LATENCY: 14ms</span>
          <span className={darkMode ? 'text-indigo-500' : 'text-indigo-300'}>|</span>
          <span>ROS 2 NODES: 128 RUNNING</span>
        </div>
      </div>

      {/* Top Bar Contract */}
      <header className={`sticky top-[31px] z-40 backdrop-blur-2xl border-b transition-colors duration-300 ${darkMode ? 'bg-[#030712]/80 border-white/10' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          <a href="#" className={`flex items-center gap-3 text-lg font-black tracking-tight whitespace-nowrap shrink-0 group ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/40 group-hover:scale-110 transition-transform duration-300 border border-white/20">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className={`bg-gradient-to-r bg-clip-text text-transparent text-xl font-black ${darkMode ? 'from-white via-indigo-200 to-indigo-400' : 'from-indigo-600 via-violet-600 to-indigo-800'}`}>
                JETBOT HUB
              </span>
              <span className={`block text-[10px] font-mono tracking-widest uppercase ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                3D ROBOTICS MATRIX
              </span>
            </div>
          </a>

          <nav className={`hidden md:flex items-center gap-8 text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0">Projects</a>
            <a href="#stats" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0">Statistics</a>
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0">About</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-xl border transition-all shadow-sm cursor-pointer ${darkMode ? 'bg-white/5 border-white/10 text-amber-400 hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'}`}
              aria-label="Toggle theme"
              title={darkMode ? "Chuyển sang Chế độ Sáng" : "Chuyển sang Chế độ Tối"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={openRandomProject}
              className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 rounded-2xl shadow-xl shadow-indigo-500/30 transition-all duration-300 flex items-center gap-2 whitespace-nowrap shrink-0 hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Khám phá ngẫu nhiên</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`relative overflow-hidden pt-20 pb-24 px-6 border-b z-10 transition-colors duration-300 ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 border backdrop-blur-md shadow-2xl ${darkMode ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
              <Flame className="w-4 h-4 text-amber-500 animate-bounce" />
              <span>Bứt phá mọi giới hạn · Triển lãm 23 Đồ án Robot 3D xuất sắc</span>
            </div>
            <h1 className={`text-4xl sm:text-7xl font-black tracking-tight mb-6 text-wrap balance leading-none ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              JETBOT 3D ROBOTICS <br />
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(99,102,241,0.3)]">
                SHOWCASE MATRIX
              </span>
            </h1>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Trải nghiệm các phòng thí nghiệm robot ảo, xe tự hành ROS 2 và môi trường không gian 3D tương tác đỉnh cao do các bạn học sinh thực hiện.
            </p>
          </motion.div>

          {/* Search & Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className={`p-5 rounded-3xl shadow-2xl border max-w-3xl mx-auto backdrop-blur-3xl transition-colors duration-300 ${darkMode ? 'bg-slate-900/90 shadow-indigo-500/20 border-white/15' : 'bg-white/90 shadow-slate-300/50 border-slate-200'}`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500" />
                <input
                  type="text"
                  placeholder="Tìm kiếm theo tên học sinh, tiêu đề đồ án hoặc công nghệ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-11 pr-4 py-3.5 text-sm border rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium ${darkMode ? 'bg-slate-950/80 border-white/10 text-white placeholder:text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'}`}
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'number' | 'name')}
                  className={`px-4 py-3.5 text-xs font-bold border rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer ${darkMode ? 'bg-slate-950/80 border-white/10 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'}`}
                >
                  <option value="number">Thứ tự (#01 - #23)</option>
                  <option value="name">Tên (A-Z)</option>
                </select>

                <div className={`flex items-center border p-1.5 rounded-2xl ${darkMode ? 'bg-slate-950/80 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-xl text-xs transition-all cursor-pointer ${viewMode === 'grid' ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/40' : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    title="Grid View"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-xl text-xs transition-all cursor-pointer ${viewMode === 'list' ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/40' : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content: Projects Grid / List */}
      <main id="projects" className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className={`text-2xl font-black flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              <Zap className="w-6 h-6 text-indigo-500 animate-pulse" />
              <span>Danh sách đồ án thành viên</span>
              <span className={`text-xs font-black px-3.5 py-1.5 rounded-full border ${darkMode ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                {filteredProjects.length} / {PROJECTS.length} bài
              </span>
            </h2>
          </div>
          {bookmarks.length > 0 && (
            <div className="text-xs font-bold text-amber-500 flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/30 shadow-lg">
              <BookmarkCheck className="w-4 h-4 text-amber-500" />
              <span>Đã lưu {bookmarks.length} mục</span>
            </div>
          )}
        </div>

        {filteredProjects.length === 0 ? (
          <div className={`text-center py-24 rounded-3xl border backdrop-blur-2xl ${darkMode ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}>
            <Bot className="w-16 h-16 text-indigo-500/50 mx-auto mb-4 animate-bounce" />
            <p className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Không tìm thấy đồ án phù hợp</p>
            <p className="text-xs text-slate-500 mt-1">Hãy thử tìm kiếm với từ khóa khác</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="mt-6 px-6 py-3 text-xs font-black bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl shadow-xl hover:scale-105 transition-transform cursor-pointer"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const isBookmarked = bookmarks.includes(project.id);
              const formattedId = `#${project.id < 10 ? '0' + project.id : project.id}`;
              const randomGradient = GRADIENT_PALETTES[(project.id - 1) % GRADIENT_PALETTES.length];
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                  className={`group relative rounded-3xl border shadow-2xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer hover:-translate-y-2 ${darkMode ? 'bg-slate-900/90 border-white/10 hover:border-indigo-500/60 hover:shadow-[0_0_35px_rgba(99,102,241,0.25)]' : 'bg-white border-slate-200 hover:border-indigo-500/50 shadow-slate-200/50 hover:shadow-xl'}`}
                  onClick={() => setActiveProjectModal(project)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-transparent to-violet-500/15 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  {/* Card Header Thumbnail with Unique Random Multi-color Gradient */}
                  <div className={`relative h-48 p-5 flex flex-col justify-between overflow-hidden border-b bg-gradient-to-br ${randomGradient} animate-gradient-bg ${darkMode ? 'border-white/15' : 'border-slate-200/50'}`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_70%)]" />
                    
                    {/* Floating particle dots */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      <div className="absolute top-8 left-12 w-2 h-2 rounded-full bg-white/70 shadow-[0_0_10px_white] particle-dot-1" />
                      <div className="absolute bottom-10 right-16 w-2.5 h-2.5 rounded-full bg-amber-300/80 shadow-[0_0_12px_#fde047] particle-dot-2" />
                      <div className="absolute top-16 right-24 w-1.5 h-1.5 rounded-full bg-cyan-300/90 shadow-[0_0_8px_#67e8f9] particle-dot-3" />
                    </div>
                    
                    <div className="flex items-center justify-between relative z-10">
                      <span className="text-xs font-mono font-black px-3.5 py-1.5 rounded-xl bg-black/25 backdrop-blur-md text-white border border-white/30 shadow-xl">
                        {formattedId}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => toggleBookmark(project.id, e)}
                          className={`p-2.5 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                            isBookmarked 
                              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/40 scale-110' 
                              : 'bg-black/25 text-white/90 hover:bg-black/40 border border-white/20'
                          }`}
                          title={isBookmarked ? "Bỏ lưu" : "Lưu bài viết"}
                        >
                          {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={(e) => copyToClipboard(project.url, project.id, e)}
                          className="p-2.5 rounded-xl bg-black/25 backdrop-blur-md text-white/90 hover:bg-black/40 border border-white/20 transition-all cursor-pointer"
                          title="Sao chép liên kết"
                        >
                          {copiedId === project.id ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <span className="text-xs text-white/90 font-extrabold tracking-widest uppercase drop-shadow-sm">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-black text-white tracking-tight mt-1 line-clamp-1 drop-shadow-md">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
                    <div>
                      <h4 className={`text-sm font-bold mb-2 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {project.title}
                      </h4>
                      <p className={`text-xs line-clamp-2 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {project.description}
                      </p>
                    </div>

                    <div className={`mt-6 pt-4 border-t flex items-center justify-between ${darkMode ? 'border-white/10' : 'border-slate-100'}`}>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {project.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className={`text-[11px] font-semibold px-3 py-1 rounded-xl border ${darkMode ? 'text-slate-300 bg-white/5 border-white/10' : 'text-slate-700 bg-slate-100 border-slate-200'}`}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors group/link px-3.5 py-2 rounded-xl shadow-md"
                      >
                        <span>Mở bài</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className={`rounded-3xl border overflow-hidden shadow-2xl backdrop-blur-3xl ${darkMode ? 'bg-slate-900/90 border-white/10' : 'bg-white border-slate-200'}`}>
            <div className={`divide-y ${darkMode ? 'divide-white/10' : 'divide-slate-100'}`}>
              {filteredProjects.map((project, index) => {
                const isBookmarked = bookmarks.includes(project.id);
                const formattedId = `#${project.id < 10 ? '0' + project.id : project.id}`;
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: index * 0.02 }}
                    className={`p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors cursor-pointer group ${darkMode ? 'hover:bg-white/[0.04]' : 'hover:bg-slate-50'}`}
                    onClick={() => setActiveProjectModal(project)}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className={`text-sm font-mono font-black px-4 py-2.5 rounded-2xl border shrink-0 shadow-lg ${darkMode ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                        {formattedId}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className={`text-base font-extrabold group-hover:text-indigo-500 transition-colors truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {project.name}
                          </h3>
                          <span aria-hidden="true" className="text-slate-400">·</span>
                          <span className="text-xs text-indigo-500 font-bold uppercase tracking-wider">
                            {project.category}
                          </span>
                        </div>
                        <p className={`text-xs font-semibold mt-1 truncate ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                          {project.title}
                        </p>
                        <p className={`text-xs mt-1 line-clamp-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                      <button
                        onClick={(e) => toggleBookmark(project.id, e)}
                        className={`p-3 rounded-2xl transition-all cursor-pointer ${
                          isBookmarked 
                            ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/40' 
                            : darkMode ? 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10' : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
                        }`}
                        title={isBookmarked ? "Bỏ lưu" : "Lưu bài viết"}
                      >
                        {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={(e) => copyToClipboard(project.url, project.id, e)}
                        className={`p-3 rounded-2xl transition-all cursor-pointer ${darkMode ? 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10' : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'}`}
                        title="Sao chép liên kết"
                      >
                        {copiedId === project.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                      </button>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-5 py-2.5 text-xs font-black text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-2xl shadow-xl shadow-indigo-500/30 transition-all inline-flex items-center gap-2"
                      >
                        <span>Mở bài</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Statistics Section */}
      <section id="stats" className={`border-t py-24 px-6 relative overflow-hidden z-10 transition-colors duration-300 ${darkMode ? 'border-white/10 bg-slate-900/60' : 'border-slate-200 bg-white/70'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className={`text-3xl sm:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Thống kê hệ thống Hub
            </h2>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Các chỉ số hoạt động thời gian thực của các dự án robotics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className={`p-8 rounded-3xl border text-center shadow-2xl group transition-all hover:scale-105 ${darkMode ? 'bg-slate-950/90 border-white/10 hover:border-indigo-500' : 'bg-white border-slate-200 hover:border-indigo-500 shadow-slate-200/50'}`}>
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center mx-auto mb-5 border border-indigo-500/30 group-hover:rotate-12 transition-transform">
                <Cpu className="w-7 h-7" />
              </div>
              <div className={`text-5xl font-black tabular-nums tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>23</div>
              <div className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-wider">Đồ án thành viên</div>
            </div>

            <div className={`p-8 rounded-3xl border text-center shadow-2xl group transition-all hover:scale-105 ${darkMode ? 'bg-slate-950/90 border-white/10 hover:border-emerald-500' : 'bg-white border-slate-200 hover:border-emerald-500 shadow-slate-200/50'}`}>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-5 border border-emerald-500/30 group-hover:rotate-12 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className={`text-5xl font-black tabular-nums tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>100%</div>
              <div className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-wider">Mô phỏng 3D tương tác</div>
            </div>

            <div className={`p-8 rounded-3xl border text-center shadow-2xl group transition-all hover:scale-105 ${darkMode ? 'bg-slate-950/90 border-white/10 hover:border-violet-500' : 'bg-white border-slate-200 hover:border-violet-500 shadow-slate-200/50'}`}>
              <div className="w-14 h-14 rounded-2xl bg-violet-500/15 text-violet-500 flex items-center justify-center mx-auto mb-5 border border-violet-500/30 group-hover:rotate-12 transition-transform">
                <Layers className="w-7 h-7" />
              </div>
              <div className={`text-5xl font-black tabular-nums tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>4</div>
              <div className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-wider">Chủ đề chuyên sâu</div>
            </div>

            <div className={`p-8 rounded-3xl border text-center shadow-2xl group transition-all hover:scale-105 ${darkMode ? 'bg-slate-950/90 border-white/10 hover:border-amber-500' : 'bg-white border-slate-200 hover:border-amber-500 shadow-slate-200/50'}`}>
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto mb-5 border border-amber-500/30 group-hover:rotate-12 transition-transform">
                <Star className="w-7 h-7" />
              </div>
              <div className={`text-5xl font-black tabular-nums tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>AI Studio</div>
              <div className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-wider">Nền tảng vận hành</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`border-t py-24 px-6 z-10 relative transition-colors duration-300 ${darkMode ? 'border-white/10 bg-[#030712]' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl font-black mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Bứt Phá Mọi Giới Hạn Cùng JetBot Hub
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Nền tảng triển lãm tương tác số 1 dành cho các kỹ sư trẻ đam mê robotics, lập trình điều khiển xe tự hành và mô phỏng vật lý 3D. Mọi giới hạn về sáng tạo và công nghệ đều được hiện thực hóa tại đây.
          </p>
          <div className="inline-flex items-center gap-3 text-xs font-extrabold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 px-6 py-3 rounded-2xl border border-indigo-200 dark:border-indigo-500/35 shadow-xl">
            <Radio className="w-4 h-4 text-indigo-500 animate-pulse" />
            <span>Được hỗ trợ bởi AI Studio & Cloud Infrastructure</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-12 px-6 text-center text-xs z-10 relative transition-colors duration-300 ${darkMode ? 'border-white/10 bg-slate-950 text-slate-400' : 'border-slate-200 bg-white text-slate-600'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-bold">
            © 2026 JetBot 3D Robotics Showcase Hub. All rights reserved.
          </div>
          <div className="flex items-center gap-8 font-semibold">
            <a href="#projects" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Projects</a>
            <a href="#stats" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Statistics</a>
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">About</a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className={`rounded-3xl border max-w-lg w-full p-8 shadow-2xl relative overflow-hidden backdrop-blur-3xl ${darkMode ? 'bg-slate-900 border-white/20 text-white' : 'bg-white border-slate-200 text-slate-900'}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

              <button
                onClick={() => setActiveProjectModal(null)}
                className={`absolute top-4 right-4 p-3 rounded-2xl border transition-colors cursor-pointer ${darkMode ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-200'}`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-mono font-black px-3.5 py-1.5 rounded-xl border ${darkMode ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                  #{activeProjectModal.id < 10 ? '0' + activeProjectModal.id : activeProjectModal.id}
                </span>
                <span className="text-xs font-extrabold text-indigo-500 uppercase tracking-widest">
                  {activeProjectModal.category}
                </span>
              </div>

              <h3 className="text-2xl font-black mb-1.5">
                {activeProjectModal.name}
              </h3>
              <h4 className="text-sm font-extrabold text-indigo-500 dark:text-indigo-400 mb-5">
                {activeProjectModal.title}
              </h4>

              <p className={`text-sm leading-relaxed mb-6 font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {activeProjectModal.description}
              </p>

              <div className={`p-4.5 rounded-2xl border mb-6 flex items-center justify-between gap-3 shadow-inner ${darkMode ? 'bg-slate-950 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                <div className={`text-xs truncate font-mono ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {activeProjectModal.url}
                </div>
                <button
                  onClick={(e) => copyToClipboard(activeProjectModal.url, activeProjectModal.id, e)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl shadow-md border transition-all shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${darkMode ? 'bg-white/10 text-white border-white/10 hover:bg-white/20' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  {copiedId === activeProjectModal.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === activeProjectModal.id ? 'Đã sao chép' : 'Sao chép'}</span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className={`px-6 py-3 text-xs font-bold rounded-2xl transition-colors border cursor-pointer ${darkMode ? 'text-slate-300 hover:bg-white/5 border-transparent hover:border-white/10' : 'text-slate-700 hover:bg-slate-100 border-transparent hover:border-slate-200'}`}
                >
                  Đóng
                </button>
                <a
                  href={activeProjectModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3 text-xs font-black text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 rounded-2xl shadow-xl shadow-indigo-500/40 transition-all inline-flex items-center gap-2 hover:scale-105 active:scale-95 border border-white/20"
                >
                  <span>Truy cập đồ án ngay</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
