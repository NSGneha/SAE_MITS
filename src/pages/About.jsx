const About = () => {
    return (
        <div className="bg-black min-h-screen py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 border-l-4 border-red-600 pl-6">
                    Who We Are
                </h1>

                <div className="space-y-12 text-gray-300 text-lg leading-relaxed">
                    <section>
                        <p>
                            The SAE Club is a premier student organization dedicated to the design, manufacturing, and testing of vehicles.
                            Founded in 2010, we have grown from a small group of enthusiasts to a powerhouse team of over 50 members
                            competing in Formula SAE, Baja SAE, and Aero Design challenges.
                        </p>
                    </section>

                    <section className="grid md:grid-cols-2 gap-8 my-12">
                        <div className="bg-neutral-900 p-8 rounded-xl border-t-2 border-red-600">
                            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
                            <p>
                                To provide a platform for students to apply engineering concepts in a practical environment, fostering innovation,
                                teamwork, and technical excellence in the automotive field.
                            </p>
                        </div>
                        <div className="bg-neutral-900 p-8 rounded-xl border-t-2 border-red-600">
                            <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
                            <p>
                                To be the leading collegiate automotive engineering team, recognized for our technical prowess and the quality of
                                engineers we produce for the industry.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold text-white mb-6">Our History</h2>
                        <div className="relative border-l border-gray-700 ml-3 pl-8 space-y-8">
                            <div className="relative">
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-red-600 border-4 border-black"></span>
                                <h3 className="text-xl font-bold text-white">2024</h3>
                                <p>Top 5 finish in International Formula Student Competition.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-red-600 border-4 border-black"></span>
                                <h3 className="text-xl font-bold text-white">2020</h3>
                                <p>Launch of our first Electric Vehicle prototype.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-red-600 border-4 border-black"></span>
                                <h3 className="text-xl font-bold text-white">2010</h3>
                                <p>Club established with 12 founding members.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;
