'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { SignupForm } from '@/components/signup-form'
import { AnalyticsCard } from '@/components/analytics-card'

export default function Home() {
  const backgroundRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate background gradient
    if (backgroundRef.current) {
      gsap.to(backgroundRef.current, {
        backgroundPosition: '100% 100%',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })
    }

    // Animate cards with stagger
    if (cardsRef.current) {
      const cards = cardsRef.current.children
      gsap.fromTo(cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          delay: 1
        }
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Sign Up Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center lg:justify-end"
        >
          <SignupForm />
        </motion.div>

        {/* Right Side - Analytics Cards */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Background Gradient */}
          <div
            ref={backgroundRef}
            className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-2xl shadow-2xl"
            style={{
              backgroundSize: '200% 200%',
            }}
          />

          {/* Content */}
          <div className="relative z-10 p-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-3xl font-bold text-white mb-2"
            >
              Join Our Community
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-blue-100 mb-8"
            >
              Experience the future of digital interaction
            </motion.p>

            {/* Analytics Cards Grid */}
            <div ref={cardsRef} className="grid grid-cols-2 gap-4">
              <AnalyticsCard
                title="Inbox"
                value="176.18"
                description="New messages"
                delay={0.8}
              />
              <AnalyticsCard
                title="Engagement"
                value="89%"
                description="Active users"
                delay={1.0}
              />
              <AnalyticsCard
                title="Growth"
                value="+24.5%"
                description="This month"
                delay={1.2}
              />
              <AnalyticsCard
                title="Satisfaction"
                value="4.8/5"
                description="User rating"
                delay={1.4}
              />
            </div>

            {/* Wave Graph Illustration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
              className="mt-8 p-4 bg-white/20 backdrop-blur-sm rounded-lg"
            >
              <div className="flex items-end space-x-1 h-12">
                {[2, 4, 6, 8, 10, 8, 6, 4, 2].map((height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}px` }}
                    transition={{ duration: 0.5, delay: 1.8 + index * 0.1 }}
                    className="w-2 bg-white rounded-t-sm"
                  />
                ))}
              </div>
              <p className="text-white/80 text-sm mt-2 text-center">
                Real-time activity overview
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}