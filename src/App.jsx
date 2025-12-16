import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Award, Briefcase, Users, Coffee, Globe, Smartphone, Layout, Palette, Database, Zap, Shield, TrendingUp, Send, MapPin, Phone, Heart, Sun, Moon, Calendar, Clock, ArrowRight, Home as HomeIcon, User, Briefcase as PortfolioIcon, Server, MessageSquare } from 'lucide-react';

// Simple Router Implementation (No external dependencies needed!)
function Router({ children }) {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => setCurrentPath(window.location.hash || '#/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return children(currentPath, setCurrentPath);
}

// Smooth scroll function
const smoothScroll = (targetId) => {
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Reusable Components
function SkillCard({ icon: Icon, name, level }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-all hover:scale-105 shadow-lg">
      <Icon className="w-12 h-12 text-blue-500 mb-4" />
      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{name}</h3>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <div className="text-4xl font-bold text-blue-500 mb-2">{number}</div>
      <div className="text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
}

function ExperienceItem({ year, title, company, description }) {
  return (
    <div className="relative pl-8 pb-12 border-l-2 border-gray-300 dark:border-gray-700 last:pb-0">
      <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-0"></div>
      <div className="text-sm text-blue-400 mb-1">{year}</div>
      <h3 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white">{title}</h3>
      <div className="text-gray-600 dark:text-gray-400 mb-2">{company}</div>
      <p className="text-gray-500 dark:text-gray-500">{description}</p>
    </div>
  );
}

function ProjectCard({ title, description, image, tags, liveUrl, githubUrl }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden group hover:transform hover:scale-[1.02] transition-all duration-300 shadow-lg">
      <div className="relative overflow-hidden h-48 bg-gray-200 dark:bg-gray-700">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-60"></div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-blue-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-4">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Live Demo</span>
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function FilterButton({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full font-semibold transition-all ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg' 
          : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );
}

function ServiceCard({ icon: Icon, title, description, features }) {
  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-all hover:transform hover:scale-105 border border-gray-200 dark:border-gray-700 hover:border-blue-500 shadow-lg">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{description}</p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
            <Zap className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Blog Post Card Component
function BlogPostCard({ title, excerpt, date, readTime, image, slug, navigate }) {
  return (
    <div 
      onClick={() => navigate(`#/blog/${slug}`)}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden group hover:transform hover:scale-[1.02] transition-all duration-300 shadow-lg cursor-pointer"
    >
      <div className="relative overflow-hidden h-48 bg-gray-200 dark:bg-gray-700">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {readTime}
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{excerpt}</p>
        
        <div className="flex items-center gap-2 text-blue-500 font-semibold">
          <span>Read More</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:hello@example.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  // Data
  const skills = [
    { icon: Code, name: 'Frontend Development', level: 95 },
    { icon: Code, name: 'Backend Development', level: 90 },
    { icon: Code, name: 'UI/UX Design', level: 85 },
    { icon: Code, name: 'Database Management', level: 88 },
    { icon: Code, name: 'Cloud Services', level: 82 },
    { icon: Code, name: 'Mobile Development', level: 78 },
  ];

  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '100+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15+', label: 'Awards Won' },
  ];

  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of enterprise-scale applications using React, Node.js, and AWS. Mentoring junior developers and architecting scalable solutions.'
    },
    {
      year: '2021 - 2023',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Co.',
      description: 'Developed and maintained multiple client projects using modern web technologies. Improved application performance by 40% through optimization.'
    },
    {
      year: '2019 - 2021',
      title: 'Frontend Developer',
      company: 'Creative Agency',
      description: 'Built responsive and interactive user interfaces for various clients. Collaborated with designers to create pixel-perfect implementations.'
    },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration, inventory management, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'Web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, team workspaces, and productivity analytics.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tags: ['React', 'Firebase', 'Tailwind'],
      category: 'Web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      title: 'Fitness Tracking Mobile App',
      description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with social features.',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
      tags: ['React Native', 'Redux', 'API'],
      category: 'Mobile',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      title: 'Portfolio Website Builder',
      description: 'Drag-and-drop website builder for creative professionals with customizable templates and hosting.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      tags: ['Vue.js', 'Express', 'PostgreSQL'],
      category: 'Web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with beautiful visualizations, forecasts, and location-based alerts.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop',
      tags: ['React', 'API', 'Chart.js'],
      category: 'Web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      title: 'Social Media App',
      description: 'Mobile-first social networking app with posts, stories, messaging, and content discovery features.',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      tags: ['React Native', 'GraphQL', 'AWS'],
      category: 'Mobile',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance.',
      features: [
        'Responsive design for all devices',
        'Fast loading and optimized performance',
        'SEO-friendly architecture',
        'Cross-browser compatibility'
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
      features: [
        'iOS and Android development',
        'Cross-platform solutions',
        'App Store deployment',
        'Push notifications & analytics'
      ]
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with users in mind from concept to completion.',
      features: [
        'User research & personas',
        'Wireframing & prototyping',
        'Visual design & branding',
        'Usability testing'
      ]
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side solutions and APIs that power your applications reliably.',
      features: [
        'RESTful & GraphQL APIs',
        'Database design & optimization',
        'Authentication & security',
        'Cloud infrastructure'
      ]
    },
    {
      icon: Shield,
      title: 'Consulting',
      description: 'Expert guidance on technology strategy, architecture, and best practices.',
      features: [
        'Technical audits',
        'Architecture planning',
        'Code reviews',
        'Team training'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Optimization',
      description: 'Improve performance, SEO, and user experience of existing applications.',
      features: [
        'Performance analysis',
        'SEO improvements',
        'Code refactoring',
        'Accessibility compliance'
      ]
    }
  ];

  // Blog posts data
  const blogPosts = [
    {
      slug: 'modern-react-patterns',
      title: 'Modern React Patterns in 2025',
      excerpt: 'Exploring the latest patterns and best practices for building scalable React applications.',
      date: 'Jan 15, 2025',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
      content: `
        <h2>Introduction</h2>
        <p>React has evolved significantly over the years, and 2025 brings exciting new patterns and approaches to building modern web applications. In this article, we'll explore the most important patterns every React developer should know.</p>
        
        <h2>1. Server Components</h2>
        <p>React Server Components have revolutionized how we think about rendering. They allow us to render components on the server, reducing bundle size and improving initial load times.</p>
        
        <h2>2. Composition Over Configuration</h2>
        <p>Modern React favors composition patterns over complex configuration. This makes components more reusable and easier to test.</p>
        
        <h2>3. Custom Hooks for Everything</h2>
        <p>Custom hooks have become the go-to pattern for sharing logic between components. They're composable, testable, and incredibly powerful.</p>
        
        <h2>Conclusion</h2>
        <p>These patterns represent the future of React development. By adopting them, you'll write cleaner, more maintainable code.</p>
      `
    },
    {
      slug: 'typescript-react-guide',
      title: 'Complete TypeScript with React Guide',
      excerpt: 'Master TypeScript in React applications with practical examples and real-world use cases.',
      date: 'Jan 10, 2025',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop',
      content: `
        <h2>Why TypeScript with React?</h2>
        <p>TypeScript adds static typing to JavaScript, catching errors before they reach production. When combined with React, it creates a powerful development experience.</p>
        
        <h2>Setting Up</h2>
        <p>Getting started with TypeScript in React is easier than ever. Modern tools like Vite come with TypeScript support out of the box.</p>
        
        <h2>Typing Props</h2>
        <p>Properly typing your component props is crucial for maintaining type safety throughout your application.</p>
        
        <h2>Advanced Patterns</h2>
        <p>Learn about generic components, discriminated unions, and other advanced TypeScript patterns that make your React code bulletproof.</p>
      `
    },
    {
      slug: 'performance-optimization',
      title: 'React Performance Optimization Techniques',
      excerpt: 'Learn how to identify and fix performance bottlenecks in your React applications.',
      date: 'Jan 5, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      content: `
        <h2>Understanding React's Rendering</h2>
        <p>Before optimizing, you need to understand how React renders components and when re-renders occur.</p>
        
        <h2>Memoization Strategies</h2>
        <p>React.memo, useMemo, and useCallback are your friends. Learn when and how to use them effectively.</p>
        
        <h2>Code Splitting</h2>
        <p>Reduce your initial bundle size with dynamic imports and lazy loading.</p>
        
        <h2>Virtual Lists</h2>
        <p>Rendering thousands of items? Virtual lists are the solution for maintaining smooth scrolling.</p>
      `
    },
    {
      slug: 'state-management-2025',
      title: 'State Management in 2025',
      excerpt: 'Comparing modern state management solutions: Context, Zustand, Jotai, and more.',
      date: 'Dec 28, 2024',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      content: `
        <h2>The State of State Management</h2>
        <p>State management has evolved beyond Redux. Let's explore the modern alternatives and when to use each.</p>
        
        <h2>React Context: The Built-in Solution</h2>
        <p>Context API is perfect for simple global state. Learn its strengths and limitations.</p>
        
        <h2>Zustand: Simplicity First</h2>
        <p>Zustand offers a minimal API with powerful capabilities. It's become a favorite for many developers.</p>
        
        <h2>Choosing the Right Tool</h2>
        <p>Not every application needs complex state management. Here's how to choose the right solution for your needs.</p>
      `
    },
    {
      slug: 'web-accessibility',
      title: 'Building Accessible Web Applications',
      excerpt: 'A comprehensive guide to making your React applications accessible to everyone.',
      date: 'Dec 20, 2024',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop',
      content: `
        <h2>Why Accessibility Matters</h2>
        <p>Building accessible applications isn't just good practice—it's essential. Learn why and how to make your apps inclusive.</p>
        
        <h2>Semantic HTML</h2>
        <p>The foundation of accessibility starts with using the right HTML elements for the right purposes.</p>
        
        <h2>ARIA Attributes</h2>
        <p>When semantic HTML isn't enough, ARIA attributes bridge the gap for assistive technologies.</p>
        
        <h2>Testing for Accessibility</h2>
        <p>Learn about tools and techniques for testing your application's accessibility.</p>
      `
    },
    {
      slug: 'react-19-features',
      title: 'What\'s New in React 19',
      excerpt: 'Exploring the latest features and improvements in React 19 and what they mean for developers.',
      date: 'Dec 15, 2024',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      content: `
        <h2>React 19 is Here</h2>
        <p>The latest version of React brings exciting new features and performance improvements.</p>
        
        <h2>Actions and Optimistic Updates</h2>
        <p>React 19 introduces first-class support for actions, making form handling more intuitive.</p>
        
        <h2>Improved Server Components</h2>
        <p>Server Components are now more powerful and easier to use than ever before.</p>
        
        <h2>Migration Guide</h2>
        <p>Step-by-step instructions for upgrading your application to React 19.</p>
      `
    }
  ];

  return (
    <Router>
      {(currentPath, navigate) => {
        // Check if we're on a blog post page
        const blogPostMatch = currentPath.match(/#\/blog\/(.+)/);
        const currentBlogPost = blogPostMatch 
          ? blogPosts.find(post => post.slug === blogPostMatch[1])
          : null;

        return (
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            {/* Navigation */}
            <nav className="fixed w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                  <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('#/')}>
                    <Code className="w-8 h-8 text-blue-500" />
                    <span className="text-xl font-bold">DevPortfolio</span>
                  </div>

                  <div className="hidden md:flex items-center space-x-8">
                    <button onClick={() => { navigate('#/'); smoothScroll('home'); }} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <HomeIcon className="w-4 h-4" />
                      Home
                    </button>
                    <button onClick={() => { navigate('#/'); smoothScroll('about'); }} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <User className="w-4 h-4" />
                      About
                    </button>
                    <button onClick={() => { navigate('#/'); smoothScroll('portfolio'); }} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <PortfolioIcon className="w-4 h-4" />
                      Portfolio
                    </button>
                    <button onClick={() => { navigate('#/'); smoothScroll('services'); }} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <Server className="w-4 h-4" />
                      Services
                    </button>
                    <button onClick={() => navigate('#/blog')} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Blog
                    </button>
                    <button onClick={() => { navigate('#/'); smoothScroll('contact'); }} className="hover:text-blue-500 transition-colors flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Contact
                    </button>
                    
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
                      aria-label="Toggle dark mode"
                    >
                      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                  </div>

                  <div className="md:hidden flex items-center gap-2">
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
                      aria-label="Toggle dark mode"
                    >
                      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                    >
                      {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                  </div>
                </div>
              </div>

              {mobileMenuOpen && (
                <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                  <div className="px-4 py-4 space-y-3">
                    <button onClick={() => { navigate('#/'); smoothScroll('home'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">Home</button>
                    <button onClick={() => { navigate('#/'); smoothScroll('about'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">About</button>
                    <button onClick={() => { navigate('#/'); smoothScroll('portfolio'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">Portfolio</button>
                    <button onClick={() => { navigate('#/'); smoothScroll('services'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">Services</button>
                    <button onClick={() => { navigate('#/blog'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">Blog</button>
                    <button onClick={() => { navigate('#/'); smoothScroll('contact'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-blue-500 transition-colors">Contact</button>
                  </div>
                </div>
              )}
            </nav>

            {/* Conditional Rendering: Blog Post Page or Main Portfolio */}
            {currentBlogPost ? (
              // Blog Post Detail Page
              <div className="pt-24 pb-20 px-4">
                <div className="max-w-4xl mx-auto">
                  <button
                    onClick={() => navigate('#/blog')}
                    className="flex items-center gap-2 text-blue-500 hover:text-blue-400 mb-8 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    Back to Blog
                  </button>

                  <img
                    src={currentBlogPost.image}
                    alt={currentBlogPost.title}
                    className="w-full h-96 object-cover rounded-2xl mb-8"
                  />

                  <div className="flex items-center gap-6 text-gray-600 dark:text-gray-400 mb-6">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {currentBlogPost.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      {currentBlogPost.readTime}
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
                    {currentBlogPost.title}
                  </h1>

                  <div 
                    className="prose prose-lg dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: currentBlogPost.content }}
                  />
                </div>
              </div>
            ) : currentPath === '#/blog' ? (
              // Blog List Page
              <div className="pt-24 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                      Thoughts, tutorials, and insights about web development, React, and modern technologies.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                      <BlogPostCard
                        key={post.slug}
                        {...post}
                        navigate={navigate}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Main Portfolio Page
              <>
                {/* Hero Section */}
                <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
                  <div className="max-w-7xl mx-auto text-center">
                    <div className="mb-8 animate-fadeIn">
                      <div className="inline-block p-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
                        <img
                          src="https://res.cloudinary.com/dhhaiy58r/image/upload/v1765746747/Personal/DSC_6584_1_beesie.jpg"
                          alt="Profile"
                          className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-900"
                        />
                      </div>
                      <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Ifeanyi Nnamani
                      </h1>
                      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-2">Full Stack Developer</p>
                      <p className="text-lg text-gray-500 dark:text-gray-500 max-w-2xl mx-auto mb-8">
                        Building elegant solutions to complex problems. Passionate about clean code, modern architecture, and exceptional user experiences.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                      <button
                        onClick={() => smoothScroll('portfolio')}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 w-full sm:w-auto shadow-lg"
                      >
                        View My Work
                      </button>
                      <button
                        onClick={() => smoothScroll('contact')}
                        className="px-8 py-3 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 rounded-lg font-semibold transition-all hover:scale-105 w-full sm:w-auto shadow-lg"
                      >
                        Get In Touch
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-6">
                      <a
                        href="https://github.com/NzeStan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 shadow-lg"
                      >
                        <Github className="w-6 h-6" />
                      </a>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 shadow-lg"
                      >
                        <Linkedin className="w-6 h-6" />
                      </a>
                      <a
                        href="mailto:nnamaniifeanyi10@gmail.com"
                        className="p-3 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 shadow-lg"
                      >
                        <Mail className="w-6 h-6" />
                      </a>
                    </div>

                    <div className="mt-16 animate-bounce">
                      <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full mx-auto flex items-start justify-center p-2">
                        <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20 px-4 bg-white dark:bg-gray-800">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
                      <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        I'm a passionate developer with expertise in building modern web applications. 
                        I love turning complex problems into simple, beautiful, and intuitive solutions.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                      {stats.map((stat, index) => (
                        <StatCard key={index} number={stat.number} label={stat.label} />
                      ))}
                    </div>

                    <div className="mb-16">
                      <h3 className="text-3xl font-bold mb-8 text-center">Technical Skills</h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skill, index) => (
                          <SkillCard 
                            key={index}
                            icon={skill.icon}
                            name={skill.name}
                            level={skill.level}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-3xl font-bold mb-8 text-center">Professional Experience</h3>
                      <div className="max-w-3xl mx-auto">
                        {experiences.map((exp, index) => (
                          <ExperienceItem
                            key={index}
                            year={exp.year}
                            title={exp.title}
                            company={exp.company}
                            description={exp.description}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Portfolio Section */}
                <section id="portfolio" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h2>
                      <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        A showcase of my recent projects. Each project represents a unique challenge and solution.
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                      <FilterButton 
                        label="All" 
                        isActive={activeFilter === 'All'}
                        onClick={() => setActiveFilter('All')}
                      />
                      <FilterButton 
                        label="Web" 
                        isActive={activeFilter === 'Web'}
                        onClick={() => setActiveFilter('Web')}
                      />
                      <FilterButton 
                        label="Mobile" 
                        isActive={activeFilter === 'Mobile'}
                        onClick={() => setActiveFilter('Mobile')}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredProjects.map((project, index) => (
                        <ProjectCard
                          key={index}
                          title={project.title}
                          description={project.description}
                          image={project.image}
                          tags={project.tags}
                          liveUrl={project.liveUrl}
                          githubUrl={project.githubUrl}
                        />
                      ))}
                    </div>

                    {filteredProjects.length === 0 && (
                      <div className="text-center py-12">
                        <p className="text-gray-600 dark:text-gray-400 text-lg">No projects found in this category.</p>
                      </div>
                    )}
                  </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20 px-4 bg-white dark:bg-gray-800">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
                      <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Comprehensive development services tailored to your needs. From concept to deployment, I've got you covered.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {services.map((service, index) => (
                        <ServiceCard
                          key={index}
                          icon={service.icon}
                          title={service.title}
                          description={service.description}
                          features={service.features}
                        />
                      ))}
                    </div>

                    <div className="mt-16 text-center">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 shadow-2xl">
                        <h3 className="text-3xl font-bold mb-4 text-white">Ready to Start Your Project?</h3>
                        <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
                          Let's discuss how I can help bring your ideas to life. Get in touch for a free consultation.
                        </p>
                        <button
                          onClick={() => smoothScroll('contact')}
                          className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
                        >
                          Get In Touch
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
                      <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
                      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Have a project in mind? Let's talk about how we can work together to bring your ideas to life.
                      </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                      <div>
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6 mb-8">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold mb-1">Email</h4>
                              <a href="mailto:nnamaniifeanyi10@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                                nnamaniifeanyi10@gmail.com
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Phone className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold mb-1">Phone</h4>
                              <a href="tel:+1234567890" className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                                +(234) 8139425458
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                              <MapPin className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold mb-1">Location</h4>
                              <p className="text-gray-600 dark:text-gray-400">Nigeria</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-4">Follow Me</h4>
                          <div className="flex gap-4">
                            <a
                              href="https://github.com/NzeStan"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-12 h-12 bg-white dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                            >
                              <Github className="w-6 h-6" />
                            </a>
                            <a
                              href="https://linkedin.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-12 h-12 bg-white dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                            >
                              <Linkedin className="w-6 h-6" />
                            </a>
                            <a
                              href="mailto:nnamaniifeanyi10@gmail.com"
                              className="w-12 h-12 bg-white dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                            >
                              <Mail className="w-6 h-6" />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div>
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div>
                            <label htmlFor="name" className="block text-sm font-semibold mb-2">
                              Your Name
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                              placeholder="John Doe"
                            />
                          </div>

                          <div>
                            <label htmlFor="email" className="block text-sm font-semibold mb-2">
                              Your Email
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                              placeholder="john@example.com"
                            />
                          </div>

                          <div>
                            <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                              Subject
                            </label>
                            <input
                              type="text"
                              id="subject"
                              name="subject"
                              value={formData.subject}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                              placeholder="Project Inquiry"
                            />
                          </div>

                          <div>
                            <label htmlFor="message" className="block text-sm font-semibold mb-2">
                              Message
                            </label>
                            <textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleInputChange}
                              required
                              rows="5"
                              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                              placeholder="Tell me about your project..."
                            ></textarea>
                          </div>

                          <button
                            type="submit"
                            className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                          >
                            <Send className="w-5 h-5" />
                            Send Message
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footer */}
                <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-12 px-4">
                  <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                      <div className="md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                          <Code className="w-8 h-8 text-blue-500" />
                          <span className="text-xl font-bold">DevPortfolio</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Building exceptional digital experiences with modern technologies. Let's create something amazing together.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                          <li><button onClick={() => { navigate('#/'); smoothScroll('home'); }} className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Home</button></li>
                          <li><button onClick={() => { navigate('#/'); smoothScroll('about'); }} className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">About</button></li>
                          <li><button onClick={() => { navigate('#/'); smoothScroll('portfolio'); }} className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Portfolio</button></li>
                          <li><button onClick={() => { navigate('#/'); smoothScroll('services'); }} className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Services</button></li>
                          <li><button onClick={() => navigate('#/blog')} className="text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">Blog</button></li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                          <li>nnamaniifeanyi10@gmail.com</li>
                          <li>+(234) 8139425458</li>
                          <li>Nigeria</li>
                        </ul>
                      </div>
                    </div>

                    <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        © 2025 NzeStan. All rights reserved.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-1">
                        Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> using React
                      </p>
                    </div>
                  </div>
                </footer>
              </>
            )}
          </div>
        );
      }}
    </Router>
  );
}

export default App;