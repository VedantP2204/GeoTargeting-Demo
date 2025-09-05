import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

// Menu data configuration
const menuData = {
  Products: {
    'ICV Trucks': [
      { name: 'Light Duty Trucks', href: '#' },
      { name: 'Medium Duty Trucks', href: '#' },
      { name: 'Heavy Duty Trucks', href: '#' },
      { name: 'Electric Trucks', href: '#' }
    ],
    'Haulage': [
      { name: 'Container Transport', href: '#' },
      { name: 'Bulk Materials', href: '#' },
      { name: 'Specialized Cargo', href: '#' },
      { name: 'Long Distance', href: '#' }
    ],
    'Tippers': [
      { name: 'Standard Tippers', href: '#' },
      { name: 'Multi-Axle Tippers', href: '#' },
      { name: 'Mining Tippers', href: '#' },
      { name: 'Construction Tippers', href: '#' }
    ]
  },
  Company: {
    'About Us': [
      { name: 'Our Story', href: '#' },
      { name: 'Leadership Team', href: '#' },
      { name: 'Mission & Vision', href: '#' },
      { name: 'Awards & Recognition', href: '#' }
    ],
    'Services': [
      { name: 'Maintenance', href: '#' },
      { name: 'Fleet Management', href: '#' },
      { name: 'Training Programs', href: '#' },
      { name: 'Customer Support', href: '#' }
    ],
    'Locations': [
      { name: 'Manufacturing Plants', href: '#' },
      { name: 'Service Centers', href: '#' },
      { name: 'Dealerships', href: '#' },
      { name: 'Global Presence', href: '#' }
    ]
  },
  Investors: {
    'Financial Info': [
      { name: 'Annual Reports', href: '#' },
      { name: 'Quarterly Results', href: '#' },
      { name: 'Financial Highlights', href: '#' },
      { name: 'Stock Information', href: '#' }
    ],
    'Governance': [
      { name: 'Board of Directors', href: '#' },
      { name: 'Policies', href: '#' },
      { name: 'Compliance', href: '#' },
      { name: 'Code of Conduct', href: '#' }
    ],
    'Events': [
      { name: 'Investor Meetings', href: '#' },
      { name: 'Earnings Calls', href: '#' },
      { name: 'Presentations', href: '#' },
      { name: 'Calendar', href: '#' }
    ]
  },
  Media: {
    'News': [
      { name: 'Press Releases', href: '#' },
      { name: 'Company News', href: '#' },
      { name: 'Industry Updates', href: '#' },
      { name: 'Event Coverage', href: '#' }
    ],
    'Resources': [
      { name: 'Media Kit', href: '#' },
      { name: 'Brand Guidelines', href: '#' },
      { name: 'High-res Images', href: '#' },
      { name: 'Video Library', href: '#' }
    ],
    'Contact': [
      { name: 'Media Relations', href: '#' },
      { name: 'Press Contacts', href: '#' },
      { name: 'Interview Requests', href: '#' },
      { name: 'Media Inquiry Form', href: '#' }
    ]
  },
  Careers: {
    'Opportunities': [
      { name: 'Current Openings', href: '#' },
      { name: 'Graduate Programs', href: '#' },
      { name: 'Internships', href: '#' },
      { name: 'Remote Positions', href: '#' }
    ],
    'Life at Company': [
      { name: 'Work Culture', href: '#' },
      { name: 'Benefits & Perks', href: '#' },
      { name: 'Employee Stories', href: '#' },
      { name: 'Diversity & Inclusion', href: '#' }
    ],
    'Growth': [
      { name: 'Learning & Development', href: '#' },
      { name: 'Career Paths', href: '#' },
      { name: 'Mentorship Programs', href: '#' },
      { name: 'Skills Training', href: '#' }
    ]
  }
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [megaMenuPosition, setMegaMenuPosition] = useState({});
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  // Handle scroll effect and resize
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    const handleResize = () => {
      // Reset mega menu position on resize
      if (activeMenuItem) {
        setActiveMenuItem(null);
        setActiveSubMenu(null);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeMenuItem]);

  // Handle menu hover with position calculation
  const handleMouseEnter = (item, event) => {
    setActiveMenuItem(item);
    
    // Set the first section as active by default
    const firstSection = Object.keys(menuData[item])[0];
    setActiveSubMenu(firstSection);
    
    // Calculate optimal position for mega menu
    const menuElement = event.currentTarget;
    const rect = menuElement.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const megaMenuWidth = 896; // max-w-4xl = 896px
    const padding = 32; // 32px padding from edges
    
    // Calculate center position
    let leftOffset = rect.left + (rect.width / 2) - (megaMenuWidth / 2);
    
    // Check if mega menu would go beyond right edge
    if (leftOffset + megaMenuWidth > viewportWidth - padding) {
      leftOffset = viewportWidth - megaMenuWidth - padding;
    }
    
    // Check if mega menu would go beyond left edge
    if (leftOffset < padding) {
      leftOffset = padding;
    }
    
    setMegaMenuPosition({
      [item]: {
        left: leftOffset,
        transform: 'none'
      }
    });
  };

  const handleMouseLeave = () => {
    setActiveMenuItem(null);
    setActiveSubMenu(null);
  };

  const handleSubMenuHover = (section) => {
    setActiveSubMenu(section);
  };

  // Handle mobile accordion
  const toggleMobileAccordion = (item) => {
    setMobileAccordion(mobileAccordion === item ? null : item);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileAccordion(null);
  };

  const menuItems = Object.keys(menuData);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg backdrop-blur-sm' 
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-gray-900">
              TruckCo
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 ">
            {menuItems.map((item) => (
              <div
                key={item}
                className="relative"
                onMouseEnter={(e) => handleMouseEnter(item, e)}
                onMouseLeave={handleMouseLeave}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 cursor-pointer">
                  <span>{item}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Mega Menu with Smart Positioning */}
                {activeMenuItem === item && (
                  <div 
                    className="fixed top-11 w-screen max-w-4xl z-50"
                    style={{
                      left: megaMenuPosition[item]?.left || '50%',
                      transform: megaMenuPosition[item]?.transform || 'translateX(-50%)'
                    }}
                  >
                    <div className="bg-white rounded-lg shadow-2xl border border-gray-100 mt-2 animate-in fade-in-0 zoom-in-95 duration-200 overflow-hidden">
                      <div className="flex min-h-80">
                        {/* Left Sidebar - Section Navigation */}
                        <div className="w-1/3 bg-gray-50 border-r border-gray-200">
                          <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-300 pb-2">
                              {item}
                            </h3>
                            <nav className="space-y-1">
                              {Object.keys(menuData[item]).map((section) => (
                                <button
                                  key={section}
                                  onMouseEnter={() => handleSubMenuHover(section)}
                                  className={`w-full text-left px-4 py-3 rounded-md transition-all duration-200 ${
                                    activeSubMenu === section
                                      ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                  }`}
                                >
                                  <span className="font-medium">{section}</span>
                                </button>
                              ))}
                            </nav>
                          </div>
                        </div>
                        
                        {/* Right Content Area */}
                        <div className="flex-1 p-6">
                          {activeSubMenu && (
                            <div className="animate-in fade-in-0 slide-in-from-left-2 duration-200">
                              <h4 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-3">
                                {activeSubMenu}
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {menuData[item][activeSubMenu]?.map((link) => (
                                  <a
                                    key={link.name}
                                    href={link.href}
                                    className="group flex items-center p-3 rounded-lg hover:bg-blue-50 transition-all duration-200"
                                  >
                                    <div className="flex-1">
                                      <p className="text-gray-700 group-hover:text-blue-600 font-medium transition-colors duration-200">
                                        {link.name}
                                      </p>
                                    </div>
                                    <div className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
                                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                      </svg>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2 rounded-md transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 animate-in slide-in-from-top-2 duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1 max-h-96 overflow-y-auto">
              {menuItems.map((item) => (
                <div key={item} className="border-b border-gray-100 last:border-b-0">
                  <button
                    onClick={() => toggleMobileAccordion(item)}
                    className="flex items-center justify-between w-full px-3 py-3 text-left text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="font-medium">{item}</span>
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileAccordion === item ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  {/* Mobile Accordion Content */}
                  {mobileAccordion === item && (
                    <div className="px-3 pb-3 animate-in slide-in-from-top-1 duration-200">
                      {Object.entries(menuData[item]).map(([section, links]) => (
                        <div key={section} className="mb-4 last:mb-0">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 px-2">
                            {section}
                          </h4>
                          <ul className="space-y-1">
                            {links.map((link) => (
                              <li key={link.name}>
                                <a
                                  href={link.href}
                                  onClick={closeMobileMenu}
                                  className="block px-4 py-1 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors duration-200"
                                >
                                  {link.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar