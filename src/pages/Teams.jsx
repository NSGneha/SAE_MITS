import { Linkedin, Github } from 'lucide-react';

const Teams = () => {
    const teamMembers = [
        {
            name: "Alex Johnson",
            role: "Team Captain",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
            team: "Management"
        },
        {
            name: "Sarah Lee",
            role: "Technical Lead",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
            team: "Technical"
        },
        {
            name: "David Chen",
            role: "Suspension Lead",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
            team: "Technical"
        },
        {
            name: "Emily Davis",
            role: "Electronics Lead",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
            team: "Electronics"
        },
        {
            name: "Michael Brown",
            role: "Marketing Head",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
            team: "Management"
        },
        {
            name: "Jessica Wilson",
            role: "Chassis Lead",
            img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
            team: "Technical"
        }
    ];

    return (
        <div className="bg-black min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet the <span className="text-red-600">Team</span></h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        The brilliant minds behind our high-performance vehicles. A diverse group of engineers, designers, and managers working together.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="group bg-neutral-900 rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                            <div className="h-64 bg-neutral-800 relative overflow-hidden">
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6 space-x-4">
                                    <a href="#" className="p-2 bg-red-600 rounded-full text-white hover:bg-red-700 transition-colors">
                                        <Linkedin className="h-5 w-5" />
                                    </a>
                                    <a href="#" className="p-2 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors">
                                        <Github className="h-5 w-5" />
                                    </a>
                                </div>
                            </div>
                            <div className="p-6 border-t-4 border-red-600">
                                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                                <p className="text-red-500 font-medium mb-1">{member.role}</p>
                                <p className="text-xs text-gray-500 uppercase tracking-widest">{member.team}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Teams;
