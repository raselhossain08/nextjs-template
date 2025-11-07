'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ActivateAccountPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
            >
                <Card className="w-full max-w-md border-0 shadow-2xl bg-white/90 backdrop-blur-sm text-center">
                    <CardHeader className="space-y-4">
                        <Link href="/" className="flex items-center justify-center text-blue-500 hover:text-blue-600 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to home
                        </Link>
                        <div className="flex justify-center">
                            <CheckCircle className="w-16 h-16 text-green-500" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-gray-800">
                            Account Activated!
                        </CardTitle>
                        <p className="text-gray-600">
                            Your account has been successfully activated. You can now sign in to your account.
                        </p>
                    </CardHeader>
                    <CardContent>
                        <Link href="/sign-in">
                            <Button className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white">
                                Continue to Sign In
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}