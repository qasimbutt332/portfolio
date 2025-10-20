'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Calendar, Tag } from 'lucide-react'

const Projects = () => {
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
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const projects = [
    {
      title: 'BOCI Community App',
      description: 'Developed backend infrastructure using Node.js and MySQL for a vibrant community platform. Implemented real-time chat features with Socket.io, integrated multiple payment gateways including Stripe, PayPal, Square Gateway, and Printful API. Created dynamic posting system for community updates and business showcases with VIP user role management.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
      technologies: ['Node.js', 'MySQL', 'Socket.io', 'Stripe', 'PayPal', 'Square Gateway', 'Printful API', 'Nodemailer'],
      live: 'https://blackownedcharlotteinc.com',
      date: 'March 2023',
      featured: true,
    },
    {
      title: 'ORBIX (Customize AI-Bot)',
      description: 'Developed AI Bot backend using Node.js and Mongoose for personalized insurance suggestions. Integrated Stripe for secure transactions and customized algorithms for accurate recommendations. Built comprehensive admin panel in React.js with real-time bot configuration management and user data oversight.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
      technologies: ['Node.js', 'Mongoose', 'Stripe', 'React', 'AI Integration', 'Admin Panel'],
      live: 'https://orbix.ai',
      date: 'September 2023',
      featured: true,
    },
    {
      title: 'REPERFORM (Real Estate)',
      description: 'Full-stack real estate platform using PHP Laravel with dual role implementation for users and principals. Developed subscription module with Stripe and PayPal integration, Google API integration for advanced filtering. Conducted comprehensive codebase audit and bug fixes for optimal performance and stability.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
      technologies: ['PHP', 'Laravel', 'Stripe', 'PayPal', 'Google API', 'MySQL'],
      live: '#',
      date: 'May 2024',
      featured: true,
    },
    {
      title: 'JvLands (Real Estate Web & App)',
      description: 'Full-stack lead management system with React.js frontend and Node.js + MSSQL backend. Integrated Manzil Maps API for geographical lead visualization and implemented auto-assignment logic for dealers based on district mapping. Built responsive UI with real-time updates and comprehensive admin panel controls.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
      technologies: ['React.js', 'Node.js', 'MSSQL', 'Manzil Maps API', 'Real-time Updates'],
      live: 'https://jvlands.com',
      date: 'November 2024',
      featured: true,
    },
    {
      title: 'JVCRM (Customer Relationship Management)',
      description: 'Scalable CRM platform using React.js frontend and Node.js + MySQL with GraphQL backend. Implemented role-based access control for Admins, Sales Managers, and Agents with automated lead distribution among teams. Developed real-time dashboards for activity tracking and performance reports with advanced filtering capabilities.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2025&q=80',
      technologies: ['React.js', 'Node.js', 'MySQL', 'GraphQL', 'JWT', 'Real-time Dashboard'],
      live: '#',
      date: '2024',
      featured: false,
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive and animated portfolio website showcasing projects and skills. Features smooth animations, dark mode, and mobile-first design with enhanced user experience.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2374&q=80',
      technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
      live: '#',
      date: '2024',
      featured: false,
    },
  ]

  const featuredProjects = projects.filter(project => project.featured)
  const otherProjects = projects.filter(project => !project.featured)

  return (
    <section id="projects" className="section-padding bg-white dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { 
                opacity: 1, 
                y: 0 
              } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              My <motion.span 
                className="gradient-text inline-block"
                whileHover={{ 
                  scale: 1.05,
                  rotateX: [0, 5, -5, 0]
                }}
                transition={{ duration: 0.4 }}
              >
                Projects
              </motion.span>
            </motion.h2>
            <motion.p 
              className="text-lg text-dark-600 dark:text-dark-300 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { 
                opacity: 1, 
                y: 0 
              } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Here are some of the projects I've worked on. Each one represents a unique challenge and learning opportunity.
            </motion.p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="mb-16">
            <motion.h3 
              className="text-2xl font-semibold text-dark-900 dark:text-white mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { 
                opacity: 1, 
                x: 0 
              } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Featured Projects
            </motion.h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: -15 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    rotateX: 0
                  } : { opacity: 0, y: 80, scale: 0.8, rotateX: -15 }}
                  transition={{ 
                    duration: 1.0, 
                    delay: index * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -15,
                    scale: 1.03,
                    rotateY: 8,
                    rotateX: 5,
                    boxShadow: "0 30px 60px rgba(59, 130, 246, 0.2)",
                    transition: {
                      duration: 0.3,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    rotateX: 0,
                    rotateY: 0
                  }}
                  className="bg-white dark:bg-dark-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 relative group"
                >
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                      whileHover={{ 
                        scale: 1.08,
                        filter: "brightness(1.1) contrast(1.1)"
                      }}
                      transition={{ 
                        duration: 0.6,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {project.live !== '#' && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ scale: 0, rotate: 180 }}
                          whileHover={{ 
                            scale: 1.2, 
                            rotate: [0, 15, -15, 5, -5, 0],
                            boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
                            background: "rgba(16, 185, 129, 0.1)"
                          }}
                          whileTap={{ scale: 0.9 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          className="bg-white dark:bg-dark-800 p-2.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-600"
                        >
                          <ExternalLink size={16} className="text-dark-600 dark:text-dark-300" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Calendar size={16} className="text-primary-500" />
                      <span className="text-sm text-dark-500 dark:text-dark-400">{project.date}</span>
                    </div>
                    <h4 className="text-xl font-semibold text-dark-900 dark:text-white mb-3">
                      {project.title}
                    </h4>
                    <p className="text-dark-600 dark:text-dark-300 mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0, y: 20 }}
                          animate={inView ? { 
                            opacity: 1, 
                            scale: 1, 
                            y: 0 
                          } : { opacity: 0, scale: 0, y: 20 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.1 + techIndex * 0.05,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ 
                            scale: 1.1, 
                            y: -2,
                            boxShadow: "0 8px 16px rgba(59, 130, 246, 0.2)"
                          }}
                          className="flex items-center space-x-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1.5 rounded-full text-sm font-medium border border-primary-200 dark:border-primary-700 hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors duration-200"
                        >
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <Tag size={12} />
                          </motion.div>
                          <span>{tech}</span>
                        </motion.span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      {project.live !== '#' && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ 
                            scale: 1.05, 
                            x: 2
                          }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 group"
                        >
                          <motion.div
                            whileHover={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 0.5 }}
                          >
                            <ExternalLink size={16} />
                          </motion.div>
                          <span className="text-sm font-medium group-hover:underline">Live Demo</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Other Projects */}
          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-2xl font-semibold text-dark-900 dark:text-white mb-8"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { 
                opacity: 1, 
                x: 0 
              } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Other Projects
            </motion.h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1 
                  } : { opacity: 0, y: 60, scale: 0.9 }}
                  transition={{ 
                    duration: 0.7, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 120
                  }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                    rotateY: 3,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
                  }}
                  className="bg-white dark:bg-dark-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-400 relative group"
                >
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                      whileHover={{ 
                        scale: 1.05,
                        filter: "brightness(1.1)"
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-400">
                      {project.live !== '#' && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ scale: 0, rotate: 90 }}
                          whileHover={{ 
                            scale: 1.15, 
                            rotate: [0, 10, -10, 0],
                            boxShadow: "0 8px 16px rgba(0,0,0,0.3)"
                          }}
                          whileTap={{ scale: 0.9 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          className="bg-white dark:bg-dark-800 p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 dark:border-gray-600"
                        >
                          <ExternalLink size={14} className="text-dark-600 dark:text-dark-300" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar size={14} className="text-primary-500" />
                      <span className="text-xs text-dark-500 dark:text-dark-400">{project.date}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-dark-900 dark:text-white mb-2">
                      {project.title}
                    </h4>
                    <p className="text-sm text-dark-600 dark:text-dark-300 mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={inView ? { 
                            opacity: 1, 
                            scale: 1 
                          } : { opacity: 0, scale: 0 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.15 + techIndex * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ 
                            scale: 1.05, 
                            y: -1,
                            boxShadow: "0 4px 8px rgba(59, 130, 246, 0.2)"
                          }}
                          className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-2 py-1 rounded text-xs font-medium border border-primary-200 dark:border-primary-700 hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors duration-200"
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 3 && (
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={inView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.15 + 0.3
                          }}
                          className="text-xs text-dark-500 dark:text-dark-400 px-2 py-1 font-medium"
                        >
                          +{project.technologies.length - 3} more
                        </motion.span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
