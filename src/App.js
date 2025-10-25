import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, ExternalLink, BookOpen, Code, Users, FileText, Award, TrendingUp, Github, Linkedin, CheckCircle, Star, Menu, X, Moon, Sun } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showMoreSamples, setShowMoreSamples] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'services', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  const writingSamples = [
    {
      title: "How to Deploy a Machine Learning Model on AWS EC2",
      platform: "Analytics Vidhya",
      description: "Comprehensive guide on deploying ML models to AWS EC2, covering setup, configuration, and best practices",
      link: "https://www.analyticsvidhya.com/blog/2022/09/how-to-deploy-a-machine-learning-model-on-aws-ec2/",
      category: "Cloud & ML",
      tags: ["AWS", "Machine Learning", "Deployment"]
    },
    {
      title: "Beginner's Guide to Geospatial Data Analysis",
      platform: "Analytics Vidhya",
      description: "Introduction to geospatial data analysis with Python, including practical examples and visualization techniques",
      link: "https://www.analyticsvidhya.com/blog/2022/06/an-beginners-guide-to-geospatial-data-analysis/",
      category: "Data Science",
      tags: ["Geospatial", "Python", "Data Analysis"]
    },
    {
      title: "Laptop Price Prediction - ML Project Lifecycle",
      platform: "Analytics Vidhya",
      description: "End-to-end machine learning project demonstrating the complete lifecycle from data collection to deployment",
      link: "https://www.analyticsvidhya.com/blog/2021/11/laptop-price-prediction-practical-understanding-of-machine-learning-project-lifecycle/",
      category: "Machine Learning",
      tags: ["Machine Learning", "Python", "Project"]
    },
    {
      title: "Image Classification with Convolutional Neural Networks",
      platform: "Analytics Vidhya",
      description: "Step-by-step guide to building your first image classification project using CNNs and TensorFlow",
      link: "https://www.analyticsvidhya.com/blog/2021/06/develop-your-first-image-classification-project-with-convolutional-neural-network/",
      category: "Deep Learning",
      tags: ["Deep Learning", "CNN", "TensorFlow"]
    }
  ];

  const additionalSamples = [
    {
      title: "Advanced Python Automation Techniques",
      platform: "Client Project",
      description: "Comprehensive guide on automating workflows using Python, covering file operations, web scraping, and API integrations",
      link: "https://docs.google.com/document/d/14xt0jo1hh275M2HV-JRBVmnqOm_vJJv4IqtsyhYCGbY/edit",
      category: "Python",
      tags: ["Python", "Automation", "APIs"]
    },
    {
      title: "Data Preprocessing Best Practices",
      platform: "Client Project",
      description: "Essential techniques for cleaning and preparing data for machine learning models with practical examples",
      link: "https://docs.google.com/document/d/1U3Xn7Zlv3Z7luZezkYzKXjDaP-P_oz1LPub0NcKj2UU/edit",
      category: "Data Science",
      tags: ["Data Preprocessing", "ML", "Python"]
    },
    {
      title: "Building Scalable Web Applications",
      platform: "Client Project",
      description: "Architecture patterns and best practices for developing production-ready web applications",
      link: "https://docs.google.com/document/d/1nh3w1DeowVPg8JNSiFnWADdWHLzoO8dN__pw5PLz8Dc/edit",
      category: "Development",
      tags: ["Web Development", "Architecture", "Best Practices"]
    },
    {
      title: "Introduction to Natural Language Processing",
      platform: "Client Project",
      description: "Beginner-friendly guide to NLP concepts, techniques, and practical implementations using Python",
      link: "https://docs.google.com/document/d/177Im20C1RCUDA5QzakFLaMQbPN3Da05jOIgjPQpBwbA/edit",
      category: "NLP",
      tags: ["NLP", "Python", "Machine Learning"]
    }
  ];

  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Technical Writing",
      description: "SEO-optimized articles, blogs, tutorials, and documentation on AI, Data Science, Python, Cloud, and Development"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Code & Project Development",
      description: "End-to-end project creation, code explanation, debugging, and optimization across multiple tech stacks"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Training & Lectures",
      description: "Weekend guest lectures, corporate training sessions, and one-on-one mentoring on Python, AI/ML, and Data Science"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Interview Preparation",
      description: "Technical interview coaching, resume optimization, and career guidance for developers and data professionals"
    }
  ];

  const skills = [
    "Python", "Machine Learning", "Data Science", "AWS", "Cloud Computing",
    "TensorFlow", "Deep Learning", "No-Code/Low-Code", "Jenkins", "Git",
    "Technical Documentation", "SEO Writing", "Tutorial Creation"
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'} backdrop-blur-md border-b`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <Code className="w-6 h-6 text-blue-600" />
              <span className="font-bold text-xl">Raghav Agrawal</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors hover:text-blue-600 ${activeSection === item.id ? 'text-blue-600 font-semibold' : ''}`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className={`md:hidden py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 ${activeSection === item.id ? 'text-blue-600 font-semibold' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-blue-500">
                <img src="/profile.jpg" alt="Raghav Agrawal" className="w-full h-full object-cover" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 pb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Raghav Agrawal
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-gray-600 dark:text-gray-300">
              Python Developer | Technical Content Writer | AI & Data Science Specialist
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-semibold">960K+ Impressions</span>
              </div>
              <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full">
                <Award className="w-5 h-5 text-green-600" />
                <span className="text-sm font-semibold">Analytics Vidhya Elite Creator</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-semibold">3.5+ Years Experience</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.analyticsvidhya.com/blog/author/agrawal71/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span>View My Articles</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>
          <div className="flex justify-center mt-12 animate-bounce">
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-blue-600">Developer Who Writes</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  As a Senior Software Engineer at Rapid7 with 3.5+ years of experience, I bring real-world development expertise to my technical writing. I don't just write about code—I live it daily.
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  My unique perspective allows me to create content that bridges the gap between complex technical concepts and practical implementation, making technology accessible to learners at all levels.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-purple-600">Educator & Mentor</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Beyond writing, I conduct weekend training sessions on Python, AI, and Data Science. I've helped international students complete their thesis projects and guide professionals in their technical journey.
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  My mission is to democratize technical knowledge through clear, actionable content that empowers developers and aspiring technologists worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Technical Expertise</h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${darkMode ? 'bg-gray-800 text-gray-200 hover:bg-blue-900/30 hover:text-blue-400' : 'bg-white text-gray-700 hover:bg-blue-100 hover:text-blue-700'} transition-colors shadow-sm`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Writing Portfolio</h2>

          <div className="text-center mb-12">
            <a
              href="https://www.analyticsvidhya.com/blog/author/agrawal71/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold text-lg"
            >
              <span>View All 45+ Articles on Analytics Vidhya</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {writingSamples.map((sample, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:shadow-lg'} transition-all duration-300 border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-semibold text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                    {sample.category}
                  </span>
                  <a
                    href={sample.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <h3 className="text-xl font-semibold mb-2">{sample.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Published on {sample.platform}</p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{sample.description}</p>
                <div className="flex flex-wrap gap-2">
                  {sample.tags.map((tag, i) => (
                    <span key={i} className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* View More Samples Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => setShowMoreSamples(!showMoreSamples)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showMoreSamples ? 'Show Less Samples' : 'View More Samples'}
            </button>
          </div>

          {/* Additional Samples */}
          {showMoreSamples && (
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-8">
              {additionalSamples.map((sample, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:shadow-lg'} transition-all duration-300 border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-sm font-semibold text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                      {sample.category}
                    </span>
                    <a
                      href={sample.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{sample.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{sample.platform}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{sample.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {sample.tags.map((tag, i) => (
                      <span key={i} className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Also Published On */}
          <div className="mt-12 text-center">
            <div className={`inline-block p-6 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
              <h3 className="text-xl font-semibold mb-4">Also Published On</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <span className={`px-4 py-2 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>KDnuggets</span>
                <span className={`px-4 py-2 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>Newton.ai</span>
                <span className={`px-4 py-2 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>Client Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Services I Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg text-center ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} transition-colors border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <div className="flex justify-center mb-4 text-blue-600">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Why Choose Me */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className={`p-8 rounded-lg ${darkMode ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}>
              <h3 className="text-2xl font-semibold mb-4 text-center">Why Choose Me?</h3>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <CheckCircle className="w-10 h-10 mx-auto mb-3 text-green-600" />
                  <h4 className="font-semibold mb-2">Practitioner's Perspective</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Real-world experience in development ensures accurate, practical content</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-10 h-10 mx-auto mb-3 text-green-600" />
                  <h4 className="font-semibold mb-2">SEO Optimized</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Content crafted to rank well and drive organic traffic to your platform</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-10 h-10 mx-auto mb-3 text-green-600" />
                  <h4 className="font-semibold mb-2">100% Original</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">No AI-generated or spun content - every piece is uniquely crafted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Key Achievements</h2>
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">45+ Published Articles</strong> on Analytics Vidhya with 960K+ impressions, recognized as Elite Creator
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Built end-to-end Resume Optimizer Pipeline</strong> using Make.com and automation tools for streamlined recruitment processes
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Conducted weekend Python training sessions</strong> for college students, helping them master programming fundamentals
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Mentored international Master's students</strong> in completing thesis projects on AI, ML, and Data Science
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Published technical content</strong> for major platforms including KDnuggets and Newton.ai
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Let's Connect</h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Looking for quality technical content that drives engagement? Need expert training sessions?
              Let's discuss how I can help your team or publication succeed.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <a
                href="mailto:raghavagrawal717@gmail.com"
                className={`p-6 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} transition-colors flex items-center justify-center space-x-3 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <Mail className="w-6 h-6 text-blue-600" />
                <div className="text-left">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold">raghavagrawal717@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+916266943835"
                className={`p-6 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} transition-colors flex items-center justify-center space-x-3 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <Phone className="w-6 h-6 text-blue-600" />
                <div className="text-left">
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold">+91 6266943835</p>
                </div>
              </a>
            </div>

            <div className="flex justify-center space-x-4 mb-8">
              <a
                href="https://www.linkedin.com/in/agrawal-raghav/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/Raghavagr"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-700 hover:bg-gray-800'} text-white transition-colors`}
              >
                <Github className="w-6 h-6" />
              </a>
            </div>

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}>
              <h3 className="text-lg font-semibold mb-3">Available For</h3>
              <div className="flex flex-wrap justify-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>Technical Writing Projects</span>
                <span className={`px-4 py-2 rounded-full text-sm ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>Weekend Training Sessions</span>
                <span className={`px-4 py-2 rounded-full text-sm ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>Content Strategy Consultation</span>
                <span className={`px-4 py-2 rounded-full text-sm ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>Technical Documentation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t`}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2025 Raghav Agrawal. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Python Developer | Technical Content Writer | Trainer
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;