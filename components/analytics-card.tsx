'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

interface AnalyticsCardProps {
    title: string
    value: string
    description?: string
    delay?: number
}

export function AnalyticsCard({ title, value, description, delay = 0 }: AnalyticsCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
        >
            <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0">
                <CardContent className="p-4">
                    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
                    {description && (
                        <p className="text-xs text-gray-400 mt-1">{description}</p>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    )
}