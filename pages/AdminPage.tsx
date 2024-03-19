// AdminPage.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { XCircleIcon } from '@heroicons/react/24/solid';
import ReactQuill from 'react-quill'; // Import ReactQuill
import 'react-quill/dist/quill.snow.css'; // Import the styles
import { useTranslation } from 'react-i18next';

const AdminPage: React.FC = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [visibility, setVisibility] = useState('Guests');
    const router = useRouter();
    const { i18n } = useTranslation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const response = await fetch('/api/addContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title,language: i18n.language, content, visibility }),
        });

        if (response.ok) {
            setTitle('');
            setContent('');
            setVisibility('Guests');
            router.push('/'); // Redirect to the home page
        } else {
            console.error('Content addition failed');
        }
    };

    return (
        <div className="flex flex-col items-start justify-start min-h-screen bg-gray-200 text-black p-8">
            <div className="absolute top-4 right-4">
                <XCircleIcon
                    onClick={() => router.push('/')}
                    className="h-6 w-6 text-gray-500 cursor-pointer"
                />
            </div>
            <h1 className="text-4xl font-bold mb-8">Admin Page</h1>
            <form onSubmit={handleSubmit} className="w-full">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <ReactQuill
                    value={content}
                    onChange={setContent}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md overflow-auto"
                    style={{ height: 'calc(50vh)' }}
                />
                <label className="block mb-2">Visibility:</label>
                <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                    className="mb-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                    <option value="Guests">Guests</option>
                    <option value="Registered users">Registered users</option>
                </select>
                <button type="submit" className="mt-4 w-full px-3 py-2 bg-blue-600 text-white rounded-md">
                    Add Content
                </button>
            </form>
        </div>
    );
};

export default AdminPage;