// LoginPage.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { login } from '../redux/userSlice'; // Import the login action
import { XCircleIcon } from '@heroicons/react/24/solid'; // Import the XIcon component

const LoginPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const dispatch = useDispatch();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Send a POST request to your API
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        // Check the response
        if (response.ok) {
            // If the login was successful, dispatch the login action
            const user = await response.json();
            dispatch(login(user.username)); // Pass only the username as the payload

            // Then, redirect to the home page
            router.push('/');
        } else {
            // If the login failed, log the error and clear the password field
            console.error('Login failed');
            setPassword('');
        }
    };

    const handleSignup = () => {
        // Redirect to the signup page
        router.push('/signup');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200 text-black">
            <div className="absolute top-4 right-4">
                <XCircleIcon 
                    onClick={() => router.push('/')} // Navigate to the home page when the XIcon is clicked
                    className="h-6 w-6 text-gray-500 cursor-pointer"
                />
            </div>
            <h1 className="text-4xl font-bold mb-8">Login</h1>
            <form onSubmit={handleSubmit} className="w-64">
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <button type="submit" className="w-full px-3 py-2 bg-blue-600 text-white rounded-md">
                    Login
                </button>
                <p className="mt-4 text-center">
                    Don't have an account? 
                    <a onClick={handleSignup} className="text-blue-500 cursor-pointer">
                        Sign Up
                    </a>
                </p>
            </form>
        </div>
    );
};

export default LoginPage;