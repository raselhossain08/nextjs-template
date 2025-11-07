'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, Mail, Lock, User } from 'lucide-react'
import gsap from 'gsap'

interface FormData {
    name: string
    email: string
    password: string
}

export function SignupForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        password: ''
    })
    const [currentStep, setCurrentStep] = useState(0)
    const formRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (formRef.current) {
            gsap.fromTo(formRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
            )
        }
    }, [])

    const handleInputChange = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const steps = [
        { field: 'name' as keyof FormData, label: 'Full Name', icon: User },
        { field: 'email' as keyof FormData, label: 'Email Address', icon: Mail },
        { field: 'password' as keyof FormData, label: 'Password', icon: Lock },
    ]

    const isStepComplete = (stepIndex: number) => {
        const field = steps[stepIndex].field
        return formData[field].length > 0
    }

    return (
        <div ref={formRef} className="w-full max-w-md">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-gray-800">
                        Create Account
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Progress Steps */}
                    <div className="flex justify-between items-center mb-8">
                        {steps.map((step, index) => (
                            <div key={step.field} className="flex items-center">
                                <div className="flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${isStepComplete(index)
                                            ? 'bg-blue-500 border-blue-500 text-white'
                                            : currentStep === index
                                                ? 'border-blue-500 text-blue-500'
                                                : 'border-gray-300 text-gray-300'
                                        }`}>
                                        {isStepComplete(index) ? (
                                            <Check className="w-4 h-4" />
                                        ) : (
                                            <span>{index + 1}</span>
                                        )}
                                    </div>
                                    <span className="text-xs mt-1 text-gray-500">{step.label}</span>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className={`w-12 h-0.5 mx-2 ${isStepComplete(index) ? 'bg-blue-500' : 'bg-gray-300'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                        {steps.map((step, index) => (
                            <AnimatePresence key={step.field}>
                                {currentStep === index && (
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="relative">
                                            <step.icon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                            <Input
                                                type={step.field === 'password' ? 'password' : step.field === 'email' ? 'email' : 'text'}
                                                placeholder={`Enter your ${step.label.toLowerCase()}`}
                                                value={formData[step.field]}
                                                onChange={(e) => handleInputChange(step.field, e.target.value)}
                                                className="pl-10 pr-10 h-12 border-gray-200 focus:border-blue-500"
                                            />
                                            {isStepComplete(index) && (
                                                <Check className="absolute right-3 top-3 h-4 w-4 text-green-500" />
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-4">
                        <Button
                            variant="outline"
                            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                            disabled={currentStep === 0}
                            className="border-gray-300"
                        >
                            Back
                        </Button>

                        {currentStep < steps.length - 1 ? (
                            <Button
                                onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                                disabled={!isStepComplete(currentStep)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-8"
                            >
                                Next
                            </Button>
                        ) : (
                            <Button
                                onClick={() => console.log('Sign up:', formData)}
                                disabled={!isStepComplete(currentStep)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-8"
                            >
                                Sign Up
                            </Button>
                        )}
                    </div>

                    {/* Social Login */}
                    <div className="pt-6 border-t border-gray-200">
                        <p className="text-center text-sm text-gray-600 mb-4">Or continue with</p>
                        <div className="flex justify-center space-x-4">
                            {['Instagram', 'TikTok', 'Facebook', 'Google'].map((social) => (
                                <button
                                    key={social}
                                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-blue-500 transition-colors"
                                >
                                    <span className="text-xs font-medium text-gray-600">{social[0]}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}