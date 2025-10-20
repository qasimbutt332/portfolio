'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Palette, Smartphone, Zap } from 'lucide-react'

const About = () => {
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

  const skills = [
    { name: 'HTML5 & CSS3', percentage: 95 },
    { name: 'JavaScript & TypeScript', percentage: 90 },
    { name: 'React/Next.js', percentage: 88 },
    { name: 'Node.js & Express.js', percentage: 85 },
    { name: 'PHP & Backend Development', percentage: 82 },
    { name: 'Database Management (Sequelize)', percentage: 80 },
    { name: 'API Integrations (Stripe, PayPal, Google API)', percentage: 88 },
    { name: 'Socket.io & Real-time Apps', percentage: 75 },
    { name: 'System Architecture Design', percentage: 90 },
    { name: 'Code Optimization & Performance', percentage: 85 },
  ]

  const services = [
    {
      icon: Code,
      title: 'Backend Development',
      description: 'Building scalable server-side applications with Node.js, Express.js, PHP, and comprehensive database management.',
    },
    {
      icon: Palette,
      title: 'API Development & Integration',
      description: 'Creating RESTful APIs, integrating payment gateways (Stripe, PayPal), and third-party services.',
    },
    {
      icon: Smartphone,
      title: 'Real-time Systems',
      description: 'Developing real-time applications with Socket.io, admin panels, and live dashboards.',
    },
    {
      icon: Zap,
      title: 'System Optimization',
      description: 'Professional expertise in system architecture design, code optimization, and performance monitoring.',
    },
  ]

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-3xl mx-auto">
              I'm a passionate full-stack developer with strong backend expertise, specializing in scalable server-side architectures and modern web applications.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* About Text */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-dark-900 dark:text-white mb-4">
                A little bit about myself
              </h3>
              <p className="text-dark-600 dark:text-dark-300 mb-4">
                I'm a passionate Software Engineer with a BSCS in Computer Science - Software Engineering from Virtual University (2018-2022). 
                I specialize in backend development with strong expertise in Node.js, Express.js, PHP, database management, and API integrations.
              </p>
              <p className="text-dark-600 dark:text-dark-300 mb-4">
                I have extensive experience building scalable server-side applications, payment gateway integrations (Stripe, PayPal), 
                real-time systems using Socket.io, and database optimization. My backend expertise includes RESTful API development, 
                user authentication, admin panel development, and comprehensive business logic implementation.
              </p>
              <p className="text-dark-600 dark:text-dark-300 mb-4">
                I also bring expertise in system architecture design and code optimization, 
                making me particularly valuable for enterprise-level applications and scalable software development.
              </p>
              <p className="text-dark-600 dark:text-dark-300">
                I'm always eager to learn new technologies and take on challenging projects that enhance my skills as a developer.
              </p>
            </div>

              {/* Skills Progress */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-dark-900 dark:text-white">
                  My Skills
                </h4>
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-dark-700 dark:text-dark-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-primary-500 to-blue-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.percentage}%` } : { width: 0 }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Services Cards */}
            <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1 
                  } : { opacity: 0, y: 30, scale: 0.9 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  whileHover={{ 
                    scale: 1.03, 
                    y: -8,
                    rotateX: 5,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-br from-white to-gray-50 dark:from-dark-700 dark:to-dark-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-dark-600 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-4">
                      <motion.div 
                        className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <service.icon 
                          size={24} 
                          className="text-primary-600 dark:text-primary-400" 
                        />
                      </motion.div>
                    </div>
                    <h5 className="text-lg font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      {service.title}
                    </h5>
                    <p className="text-dark-600 dark:text-dark-300 text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
