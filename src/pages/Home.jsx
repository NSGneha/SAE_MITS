import { ArrowRight, Trophy, Users, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-black min-h-screen">
            {/* Hero Section */}
            <div className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Gradient/Effect */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black opacity-80" />
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/40 via-black to-black" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-6 tracking-tight">
                        PUSHING THE LIMITS OF <span className="text-red-600 block md:inline">PERFORMANCE</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
                        We are the Society of Automotive Engineers. Innovating, designing, and building the future of mobility.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link to="/membership" className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center">
                            Join the Team
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/about" className="border border-white/20 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-white/5">
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>

            {/* Highlights Section */}
            <div className="py-20 bg-neutral-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="bg-black p-8 rounded-2xl border border-red-900/20 hover:border-red-600/50 transition-colors group">
                            <Trophy className="h-12 w-12 text-red-600 mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold text-white mb-4">Championship Winners</h3>
                            <p className="text-gray-400">
                                Consistently placing in top positions at national and international SAE competitions.
                            </p>
                        </div>
                        <div className="bg-black p-8 rounded-2xl border border-red-900/20 hover:border-red-600/50 transition-colors group">
                            <Wrench className="h-12 w-12 text-red-600 mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold text-white mb-4">Hands-on Engineering</h3>
                            <p className="text-gray-400">
                                Gain real-world experience in design, manufacturing, and testing of high-performance vehicles.
                            </p>
                        </div>
                        <div className="bg-black p-8 rounded-2xl border border-red-900/20 hover:border-red-600/50 transition-colors group">
                            <Users className="h-12 w-12 text-red-600 mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold text-white mb-4">Strong Network</h3>
                            <p className="text-gray-400">
                                Connect with industry leaders, alumni, and fellow enthusiasts passionate about automotive engineering.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
