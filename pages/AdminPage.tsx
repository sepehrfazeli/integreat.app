// AdminPage.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router'; // Import the useRouter hook
import { XCircleIcon } from '@heroicons/react/24/solid'; // Import the XIcon component

const AdminPage: React.FC = () => {
    const [content, setContent] = useState('');
    const router = useRouter(); // Initialize the useRouter hook

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Send a POST request to your API
        const response = await fetch('/api/addContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content }),
        });

        // Check the response
        if (response.ok) {
            // If the content was added successfully, clear the content field
            setContent('');
        } else {
            // If the content addition failed, log the error
            console.error('Content addition failed');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200 text-black">
            <div className="absolute top-4 right-4">
                <XCircleIcon
                    onClick={() => router.push('/')} // Navigate to the home page when the XIcon is clicked
                    className="h-6 w-6 text-gray-500 cursor-pointer"
                />
            </div>
            <h1 className="text-4xl font-bold mb-8">Admin Page</h1>
            <form onSubmit={handleSubmit} className="w-64">
                <input
                    type="text"
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <button type="submit" className="w-full px-3 py-2 bg-blue-600 text-white rounded-md">
                    Add Content
                </button>
            </form>
        </div>
    );
};

export default AdminPage;