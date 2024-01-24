// pages/[title].tsx
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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

    const { i18n } = useTranslation();

    useEffect(() => {
        const fetchCard = async () => {
            const response = await fetch(`/api/getCard?title=${title}&language=${i18n.language}`);
            const data = await response.json();
            setCard(data);
        };

        if (title) {
            fetchCard();
        }
    }, [title, i18n.language]);

    if (!card) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 text-black">
            <Header />
            <div className="p-4 max-w-2xl mx-auto">
                
                <div className="prose mx-auto" dangerouslySetInnerHTML={{ __html: card.content }} />
            </div>
        </div>
    );
};

export default CardPage;