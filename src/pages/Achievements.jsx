import { Award, Flag, Star } from 'lucide-react';

const Achievements = () => {
    const awards = [
        {
            year: "2024",
            title: "1st Place - Formula Student International",
            category: "Overall Performance",
            description: "Secured top position competing against 50+ international teams. Praised for superior vehicle dynamics and engineering design.",
            icon: <TrophyIcon className="h-8 w-8 text-yellow-500" />
        },
        {
            year: "2023",
            title: "Best Design Award - Baja SAE",
            category: "Engineering Design",
            description: "Awarded for the most innovative suspension geometry and lightweight chassis implementation.",
            icon: <Star className="h-8 w-8 text-blue-500" />
        },
        {
            year: "2022",
            title: "Endurance Champion",
            category: "Performance",
            description: "Completed the grueling 4-hour endurance race without a single mechanical failure, a testament to our reliability.",
            icon: <Flag className="h-8 w-8 text-green-500" />
        }
    ];

    return (
        <div className="bg-black min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
                    <span className="text-red-600">Hall</span> of Fame
                </h1>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {awards.map((award, index) => (
                        <div key={index} className="bg-neutral-900 border border-neutral-800 p-8 rounded-xl hover:bg-neutral-800 transition-colors group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Award className="h-24 w-24 text-red-600" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-3xl font-bold text-red-600">{award.year}</span>
                                    {award.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{award.title}</h3>
                                <span className="inline-block bg-white/10 text-xs text-gray-300 px-3 py-1 rounded-full mb-4">
                                    {award.category}
                                </span>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {award.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-red-900/30 pt-16">
                    <div>
                        <div className="text-4xl font-bold text-white mb-2">50+</div>
                        <div className="text-red-600 font-medium">Awards Won</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-white mb-2">12</div>
                        <div className="text-red-600 font-medium">Cars Built</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-white mb-2">500+</div>
                        <div className="text-red-600 font-medium">Alumni</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-white mb-2">15</div>
                        <div className="text-red-600 font-medium">Years Active</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper component for icon
const TrophyIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>
);

export default Achievements;
