import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="py-16 bg-black" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Get In Touch</h2>
          <p className="mt-4 text-lg text-gray-400">Ready to plan your next event?</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400"
                required
              />
            </div>
            
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-white placeholder-gray-400"
                required
              />
            </div>
            
            <div>
              <select
                value={formData.eventType}
                onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-white"
                required
              >
                <option value="" className="text-gray-400">Select Event Type</option>
                <option value="wedding" className="text-gray-900">Wedding</option>
                <option value="corporate" className="text-gray-900">Corporate Event</option>
                <option value="birthday" className="text-gray-900">Birthday Party</option>
                <option value="other" className="text-gray-900">Other</option>
              </select>
            </div>
            
            <div>
              <textarea
                placeholder="Tell us about your event..."
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-vertical text-white placeholder-gray-400"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors font-semibold"
            >
              Send Message
            </button>
          </form>
          
          {/* Contact Information */}
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 text-lg">📞</span>
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-gray-400">+91 8143739645</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 text-lg">✉️</span>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-400">akshaygummadi12@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 text-lg">📍</span>
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-gray-400">Benagluru</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;