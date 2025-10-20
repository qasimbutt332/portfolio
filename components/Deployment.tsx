'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Server, 
  Cloud, 
  Settings, 
  Database, 
  Globe, 
  Shield, 
  Zap, 
  CheckCircle,
  ArrowRight,
  Monitor,
  HardDrive
} from 'lucide-react'

const Deployment = () => {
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

  const deploymentServices = [
    {
      icon: Cloud,
      title: 'AWS EC2 Instance Setup',
      description: 'Complete end-to-end AWS EC2 deployment with auto-scaling, load balancing, and security configurations.',
      features: ['Instance Configuration', 'Security Groups', 'Auto Scaling', 'Load Balancing', 'SSL Certificates', 'Domain Setup'],
      color: 'from-orange-400 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
    {
      icon: Server,
      title: 'Plesk Panel Management',
      description: 'Professional Plesk server setup and management for web hosting and server administration.',
      features: ['Website Management', 'Email Configuration', 'Database Setup', 'SSL Certificates', 'Domain Management', 'Backup Systems'],
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Globe,
      title: 'Hostinger Hosting Setup',
      description: 'Optimized Hostinger hosting setup with performance tuning and security hardening.',
      features: ['Shared Hosting Setup', 'Performance Optimization', 'Security Configuration', 'Email Setup', 'SSL Installation', 'Backup Management'],
      color: 'from-green-400 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: HardDrive,
      title: 'Hostinger VPS Management',
      description: 'Complete VPS setup and management with server optimization and monitoring.',
      features: ['VPS Configuration', 'Server Hardening', 'Performance Tuning', 'Monitoring Setup', 'Backup Solutions', 'Security Updates'],
      color: 'from-purple-400 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      icon: Settings,
      title: 'cPanel Administration',
      description: 'Professional cPanel setup and management for web hosting and email services.',
      features: ['Website Management', 'Email Accounts', 'Database Administration', 'File Manager', 'Subdomain Setup', 'Analytics Configuration'],
      color: 'from-cyan-400 to-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
    },
    {
      icon: Database,
      title: 'Backend API Deployment',
      description: 'Deploy and manage backend APIs with proper load balancing and database connections.',
      features: ['API Deployment', 'Database Connection', 'Environment Configuration', 'Load Balancing', 'Error Monitoring', 'Performance Optimization'],
      color: 'from-red-400 to-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
  ]

  const deploymentProcess = [
    {
      step: '01',
      title: 'Planning & Analysis',
      description: 'Analyze your project requirements and choose the optimal deployment strategy.',
      icon: Settings,
    },
    {
      step: '02',
      title: 'Server Setup',
      description: 'Configure servers, install necessary software, and set up security measures.',
      icon: Server,
    },
    {
      step: '03',
      title: 'Application Deployment',
      description: 'Deploy your frontend and backend applications with proper configurations.',
      icon: Globe,
    },
    {
      step: '04',
      title: 'Monitoring & Maintenance',
      description: 'Set up monitoring, backups, and provide ongoing maintenance support.',
      icon: Shield,
    },
  ]

  return (
    <section id="deployment" className="section-padding bg-gray-50 dark:bg-dark-900">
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
              <span className="gradient-text inline-block">Deployment & DevOps</span> Services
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
              Professional deployment services for frontend and backend applications across various hosting platforms and cloud providers.
            </motion.p>
          </motion.div>

          {/* Deployment Services Grid */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {deploymentServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={inView ? { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1 
                } : { opacity: 0, y: 60, scale: 0.9 }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 120
                }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.1)"
                }}
                className={`${service.bgColor} rounded-xl p-8 border border-gray-200 dark:border-dark-700 hover:border-opacity-50 transition-all duration-300 relative overflow-hidden group`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <motion.div 
                  className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} text-white mb-6 relative z-10`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon size={24} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-dark-600 dark:text-dark-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { 
                          opacity: 1, 
                          x: 0 
                        } : { opacity: 0, x: -20 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.1 + featureIndex * 0.05
                        }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                        <span className="text-sm text-dark-600 dark:text-dark-300">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Deployment Process */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-dark-800 rounded-2xl p-8 md:p-12 shadow-lg">
            <motion.h3 
              className="text-3xl font-bold text-dark-900 dark:text-white mb-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { 
                opacity: 1, 
                y: 0 
              } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Our Deployment Process
            </motion.h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {deploymentProcess.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0 
                  } : { opacity: 0, y: 50 }}
                  transition={{ 
                    duration: 0.7, 
                    delay: 0.6 + index * 0.15,
                    type: "spring",
                    stiffness: 120
                  }}
                  className="text-center group"
                >
                  {/* Step Number */}
                  <motion.div 
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-500 to-blue-600 text-white text-xl font-bold rounded-full mb-6 relative"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step.step}
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    />
                  </motion.div>

                  {/* Icon */}
                  <motion.div 
                    className="inline-flex p-4 bg-primary-100 dark:bg-primary-900 rounded-xl mb-4"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.3 }}
                  >
                    <step.icon size={32} className="text-primary-600 dark:text-primary-400" />
                  </motion.div>

                  {/* Content */}
                  <h4 className="text-lg font-semibold text-dark-900 dark:text-white mb-3">
                    {step.title}
                  </h4>
                  <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            variants={itemVariants} 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { 
              opacity: 1, 
              y: 0 
            } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
              <motion.h3 
                className="text-3xl font-bold mb-4"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                Ready to Deploy Your Project?
              </motion.h3>
              <p className="text-lg mb-8 opacity-90">
                Let's discuss your hosting needs and get your application live with optimal performance.
              </p>
              <motion.button
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-4 rounded-full font-semibold transition-colors duration-200 inline-flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>Get Deployment Quote</span>
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Deployment
