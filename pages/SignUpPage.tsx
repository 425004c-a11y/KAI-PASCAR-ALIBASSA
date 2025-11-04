import React, { useState } from 'react';
import { Button } from '../components/Button';
import { FacebookIcon, GoogleIcon, KaiDesignCenterLogo } from '../components/Icons';

interface SignUpPageProps {
    onSignUpSuccess: (isAdmin: boolean) => void;
    onNavigateToSignIn: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUpSuccess, onNavigateToSignIn }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSocialLogin = () => {
        onSignUpSuccess(false);
    };
    
    const handleEmailAuth = () => {
        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }
        setError('');
        onSignUpSuccess(false);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black p-4 animated-gradient">
            <div className="absolute top-8">
                 <a href="#" className="text-white hover:text-gray-300 transition-colors">
                    <KaiDesignCenterLogo className="h-20 w-auto" />
                </a>
            </div>
            <div className="bg-gray-900 border border-white/10 rounded-lg shadow-2xl w-full max-w-md p-8 z-10">
                <h2 className="text-2xl font-bold text-center mb-2">Create an Account</h2>
                <p className="text-white/60 text-center mb-8">Get started with your free account.</p>
                
                <div className="space-y-4">
                    <Button variant="secondary" className="w-full flex items-center justify-center gap-3" onClick={handleSocialLogin}>
                        <GoogleIcon className="w-5 h-5 fill-current"/>
                        Continue with Google
                    </Button>
                     <Button variant="secondary" className="w-full flex items-center justify-center gap-3" onClick={handleSocialLogin}>
                        <FacebookIcon className="w-5 h-5 fill-current"/>
                        Continue with Facebook
                    </Button>
                </div>

                <div className="my-6 flex items-center">
                    <div className="flex-grow border-t border-white/20"></div>
                    <span className="flex-shrink mx-4 text-white/50 text-sm">OR</span>
                    <div className="flex-grow border-t border-white/20"></div>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); handleEmailAuth(); }} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-white/70 block mb-2">Email</label>
                        <input 
                            type="email" 
                            placeholder="you@example.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none" 
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-white/70 block mb-2">Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none" 
                        />
                    </div>
                    
                    {error && <p className="text-red-400 text-sm text-center pt-2">{error}</p>}

                    <div className="pt-4">
                        <Button variant="primary" className="w-full" type="submit">
                           Sign Up
                        </Button>
                    </div>
                </form>

                <div className="mt-6 text-center text-sm">
                    <button onClick={onNavigateToSignIn} className="text-white/60 hover:text-gold transition-colors">
                        Already have an account? Sign In
                    </button>
                </div>
            </div>
        </div>
    );
};
