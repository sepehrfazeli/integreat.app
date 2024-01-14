// SignupPage.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { XCircleIcon } from '@heroicons/react/24/solid'; // Import the XIcon component
import { useTranslation } from 'react-i18next';

const SignupPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const router = useRouter();
    const { t } = useTranslation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Send a POST request to your API
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password, email }),
        });

        // Check the response
        if (response.ok) {
            // If the signup was successful, redirect to the login page
            router.push('/login');
        } else {
            // If the signup failed, log the error and clear the password field
            console.error('Signup failed');
            setPassword('');
        }
    };

    const handleLogin = () => {
        // Redirect to the login page
        router.push('/login');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200 text-black">
            <div className="absolute top-4 right-4">
                <XCircleIcon 
                    onClick={() => router.push('/')} // Navigate to the home page when the XIcon is clicked
                    className="h-6 w-6 text-gray-500 cursor-pointer"
                />
            </div>
            <h1 className="text-4xl font-bold mb-8">{t(`sign_up.name`)}</h1>
            <form onSubmit={handleSubmit} className="w-64">
                <input
                    type="text"
                    placeholder={t(`username.name`)}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                    type="password"
                    placeholder={t(`password.name`)}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <button type="submit" className="w-full px-3 py-2 bg-blue-600 text-white rounded-md">
                    {t(`sign_up.name`)}
                </button>
                <p className="mt-4 text-center">
                    Already have an account? 
                    <a onClick={handleLogin} className="text-blue-500 cursor-pointer">
                        {t(`login.name`)}
                    </a>
                </p>
            </form>
        </div>
    );
};

export default SignupPage;