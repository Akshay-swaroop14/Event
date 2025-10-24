import { services } from '../../data/constants';

const Services = () => {
  return (
    <section className="py-16 bg-gray-900" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Our Services</h2>
          <p className="mt-4 text-lg text-gray-400">Comprehensive event planning solutions</p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-gray-700">
              <div className="p-6">
                {/* Service Icon */}
                <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                {/* Service Title & Description */}
                <h3 className="text-xl font-bold text-white text-center mb-3">{service.title}</h3>
                <p className="text-gray-400 text-center mb-6 leading-relaxed">{service.description}</p>
                
                {/* Service Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <svg className="w-4 h-4 text-purple-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Action Button */}
                <button className="w-full border-2 border-purple-600 text-purple-400 py-3 px-6 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition-all duration-200 group-hover:shadow-md">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;