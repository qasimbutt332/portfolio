'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  const skillCategories = [
    {
      title: 'Frontend Technologies',
      skills: [
        { name: 'HTML5', level: 95, color: 'from-orange-400 to-orange-600' },
        { name: 'CSS3', level: 95, color: 'from-blue-500 to-blue-700' },
        { name: 'JavaScript', level: 90, color: 'from-yellow-400 to-yellow-600' },
        { name: 'TypeScript', level: 85, color: 'from-blue-500 to-blue-700' },
        { name: 'React', level: 88, color: 'from-blue-400 to-blue-600' },
        { name: 'Next.js', level: 85, color: 'from-gray-400 to-gray-600' },
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', level: 85, color: 'from-green-400 to-green-600' },
        { name: 'Express.js', level: 85, color: 'from-gray-400 to-gray-600' },
        { name: 'PHP', level: 80, color: 'from-purple-400 to-purple-600' },
        { name: 'MySQL', level: 82, color: 'from-orange-400 to-orange-600' },
        { name: 'Sequelize ORM', level: 80, color: 'from-blue-400 to-blue-600' },
        { name: 'Socket.io', level: 75, color: 'from-orange-400 to-orange-600' },
        { name: 'Database Design', level: 78, color: 'from-green-500 to-green-700' },
        { name: 'RESTful APIs', level: 88, color: 'from-indigo-400 to-indigo-600' },
        { name: 'Real-time Systems', level: 82, color: 'from-red-400 to-red-600' },
      ]
    },
    {
      title: 'API & Integrations',
      skills: [
        { name: 'Stripe API', level: 88, color: 'from-purple-400 to-purple-600' },
        { name: 'PayPal Integration', level: 85, color: 'from-blue-400 to-blue-600' },
        { name: 'Google API', level: 82, color: 'from-red-400 to-red-600' },
        { name: 'Square Gateway', level: 80, color: 'from-purple-500 to-purple-700' },
        { name: 'Printful API', level: 78, color: 'from-green-400 to-green-600' },
        { name: 'Third-party APIs', level: 85, color: 'from-indigo-400 to-indigo-600' },
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-dark-900">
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
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-3xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-6 text-center">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-dark-700 dark:text-dark-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                        <motion.div
                          className={`bg-gradient-to-r ${skill.color} h-2 rounded-full`}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1.2, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: 'easeOut'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="bg-white dark:bg-dark-800 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-dark-900 dark:text-white mb-6 text-center">
                Additional Expertise
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  'System Architecture Design', 'Code Optimization', 'Technical Documentation', 'API Documentation',
                  'Real-time Dashboards', 'Lead Tracking Systems', 'Admin Panel Development', 'User Management',
                  'Database Optimization', 'API Development', 'Web Application Architecture', 'Responsive Design',
                  'Version Control', 'Problem Solving', 'Team Collaboration', 'Performance Monitoring'
                ].map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-dark-700 dark:to-dark-600 p-3 rounded-lg text-center"
                  >
                    <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
