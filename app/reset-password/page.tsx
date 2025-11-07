'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Card className="w-full max-w-md border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
                    <CardHeader className="text-center space-y-4">
                        <Link href="/" className="flex items-center text-blue-500 hover:text-blue-600 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to home
                        </Link>
                        <CardTitle className="text-2xl font-bold text-gray-800">
                            Reset Password
                        </CardTitle>
                        <p className="text-gray-600 text-sm">
                            Enter your new password
                        </p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                type="password"
                                placeholder="New password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10 h-12 border-gray-200 focus:border-blue-500"
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                type="password"
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="pl-10 h-12 border-gray-200 focus:border-blue-500"
                            />
                        </div>
                        <Button className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white">
                            Reset Password
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}