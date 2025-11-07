import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
                <SignIn
                    appearance={{
                        elements: {
                            formButtonPrimary: 'bg-blue-500 hover:bg-blue-600',
                            footerActionLink: 'text-blue-500 hover:text-blue-600',
                        }
                    }}
                />
            </div>
        </div>
    )
}