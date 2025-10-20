'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Linkedin } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import ProfilePic from '@/assests/db.jpeg'

// Custom SVG icons for WhatsApp and Facebook
const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.085"/>
  </svg>
)

const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { 
      y: 60, 
      opacity: 0,
      scale: 0.9
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const imageVariants = {
    hidden: { 
      scale: 0.8,
      rotate: -10,
      opacity: 0
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3,
      },
    },
  }

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-700 pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          variants={floatingVariants}
          animate="float"
          initial="float"
        ></motion.div>
        <motion.div 
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          variants={floatingVariants}
          animate="float"
          initial="float"
          transition={{ delay: 1 }}
        ></motion.div>
        <motion.div 
          className="absolute top-40 left-1/2 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          variants={floatingVariants}
          animate="float"
          initial="float"
          transition={{ delay: 2 }}
        ></motion.div>
        
        {/* Additional floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400 rounded-full opacity-60"
            style={{
              top: `${20 + (i * 15)}%`,
              left: `${10 + (i * 15)}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + (i * 0.5),
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-8"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <motion.div
            className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mx-auto mb-8 rounded-full bg-gradient-to-r from-primary-500 to-blue-600 flex items-center justify-center shadow-2xl relative overflow-hidden ring-4 ring-white/20 dark:ring-gray-700/20"
            variants={imageVariants}
            whileHover={{ 
              scale: 1.05, 
              rotate: [0, -2, 2, 0],
              boxShadow: "0 25px 50px rgba(59, 130, 246, 0.4)"
            }}
            transition={{ 
              type: "spring", 
              stiffness: 300,
              damping: 10
            }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 to-blue-500 animate-pulse opacity-20"></div>
            <Image
              src={ProfilePic}
              alt="Qasim Ameen profile photo"
              fill
              sizes="(max-width: 640px) 160px, (max-width: 768px) 192px, 224px"
              className="object-cover rounded-full"
              style={{ objectPosition: 'center top' }}
              priority
            />
          </motion.div>
        </motion.div>

        <motion.h1 
          variants={itemVariants} 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 px-4"
        >
          <span className="text-dark-900 dark:text-white">Hi, I'm </span>
          <motion.span 
            className="gradient-text inline-block"
            whileHover={{ 
              scale: 1.05
            }}
            transition={{ duration: 0.3 }}
          >
            Qasim Ameen
          </motion.span>
        </motion.h1>

        <motion.div variants={itemVariants} className="text-lg sm:text-xl md:text-2xl text-dark-600 dark:text-dark-300 mb-8 max-w-5xl mx-auto px-4">
          <motion.p 
            className="mb-4 leading-relaxed"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Full-Stack Developer & Software Engineer with strong backend expertise in scalable server-side architectures and API development.
          </motion.p>
          <motion.p 
            className="text-base sm:text-lg mb-4 leading-relaxed"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            🚀 <span className="font-semibold text-primary-600 dark:text-primary-400">Expert Backend Specialist</span> - Crafting high-performance solutions with Node.js, Express.js, PHP, advanced database management, seamless payment gateway integrations, and enterprise-grade backend systems that scale effortlessly.
          </motion.p>
          <motion.p 
            className="text-base sm:text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            💼 <span className="font-semibold text-primary-600 dark:text-primary-400">Freelance Developer</span> - I also take on exciting freelance projects, helping startups and businesses transform their ideas into powerful, scalable web applications with cutting-edge technology.
          </motion.p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#projects')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            View My Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#contact')}
            className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-200"
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex justify-center space-x-6 mb-12">
          <motion.a
            href="https://linkedin.com/in/qasim-ameen-77355b233"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.3, 
              rotate: [0, -10, 10, 0],
              y: -5
            }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300"
          >
            <Linkedin size={24} />
          </motion.a>
          <motion.a
            href="https://wa.me/923228857210"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.3, 
              rotate: [0, -10, 10, 0],
              y: -5
            }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl text-dark-600 dark:text-dark-300 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300"
          >
            <WhatsAppIcon size={24} />
          </motion.a>
          <motion.a
            href="https://www.facebook.com/qasim.butt.9461799"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.3, 
              rotate: [0, -10, 10, 0],
              y: -5
            }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl text-dark-600 dark:text-dark-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
          >
            <FacebookIcon size={24} />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection('#about')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
          >
            <ArrowDown size={24} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
