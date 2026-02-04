import { CheckCircle, Zap, BookOpen, Users } from 'lucide-react';

const Membership = () => {
    return (
        <div className="bg-black min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Join the <span className="text-red-600">Revolution</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Become part of a legacy. Gain hands-on experience, build your network, and race against the best in the world.
                    </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    <div className="bg-neutral-900/50 p-8 rounded-2xl border border-red-900/20">
                        <div className="flex items-center mb-6">
                            <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                                <Zap className="h-8 w-8 text-red-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Technical Skills</h3>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Master CAD software, machining, composites manufacturing, and vehicle dynamics.
                            Classroom theory meets real-world application.
                        </p>
                    </div>
                    <div className="bg-neutral-900/50 p-8 rounded-2xl border border-red-900/20">
                        <div className="flex items-center mb-6">
                            <div className="bg-red-600/20 p-3 rounded-lg mr-4">
                                <Users className="h-8 w-8 text-red-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Networking</h3>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Connect with alumni working at Tesla, Ford, SpaceX, and more.
                            Attend exclusive industry events and recruitment drives.
                        </p>
                    </div>
                </div>

                {/* Join Section */}
                <div className="bg-gradient-to-r from-neutral-900 to-black border border-red-900/30 rounded-3xl p-8 md:p-12 text-center">
                    <h2 className="text-3xl font-bold text-white mb-8">Ready to Start Your Engine?</h2>

                    <div className="flex flex-col md:flex-row justify-center gap-8 text-left max-w-4xl mx-auto mb-10">
                        <div className="flex-1">
                            <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider">Step 1</h4>
                            <p className="text-white font-medium">Fill out the Application Form</p>
                            <p className="text-gray-400 text-sm mt-1">Tell us about your skills and interests.</p>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider">Step 2</h4>
                            <p className="text-white font-medium">Attend the Orientation</p>
                            <p className="text-gray-400 text-sm mt-1">September 15th, 5:00 PM @ Eng Hall.</p>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider">Step 3</h4>
                            <p className="text-white font-medium">Complete the Workshop</p>
                            <p className="text-gray-400 text-sm mt-1">Pass the basic safety and tools training.</p>
                        </div>
                    </div>

                    <button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xl px-12 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-red-900/50">
                        Apply Now
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Membership;
