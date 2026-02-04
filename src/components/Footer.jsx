import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-red-900/30 text-gray-400 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="mb-8 md:mb-0">
                        <h3 className="text-white text-lg font-bold mb-4">SAE CLUB</h3>
                        <p className="text-sm">
                            Advancing mobility knowledge and solutions for the benefit of humanity.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white text-md font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/about" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="/teams" className="hover:text-accent transition-colors">Our Teams</a></li>
                            <li><a href="/achievements" className="hover:text-accent transition-colors">Achievements</a></li>
                            <li><a href="/membership" className="hover:text-accent transition-colors">Membership</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white text-md font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>contact@saeclub.com</span>
                            </li>
                            <li>123 University Ave</li>
                            <li>Engineering Block B</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white text-md font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Linkedin className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-red-900/10 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} SAE Club. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
