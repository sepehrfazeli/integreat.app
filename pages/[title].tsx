// pages/[title].tsx
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Header from '../components/Header';

interface CardData {
    title: string;
    content: string;
    visibility: string;
    imgDir: string;
}

const CardPage: React.FC = () => {
    const router = useRouter();
    const { title } = router.query;
    const [card, setCard] = useState<CardData | null>(null);

    useEffect(() => {
        const fetchCard = async () => {
            const response = await fetch(`/api/getCard?title=${title}`);
            const data = await response.json();
            setCard(data);
        };

        if (title) {
            fetchCard();
        }
    }, [title]);

    if (!card) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 text-black">
            <Header />
            <div className="p-4 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-4 text-center">{card.title}</h1>
                <div className="prose mx-auto" dangerouslySetInnerHTML={{ __html: card.content }} />
            </div>
        </div>
    );
};

export default CardPage;