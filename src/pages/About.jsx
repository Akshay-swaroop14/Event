const About = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About EventPro</h1>
          <p className="text-xl text-blue-100">Your trusted partner in creating memorable events</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2020, EventPro has been at the forefront of event management, 
              delivering exceptional experiences for clients across various industries. 
              Our team of dedicated professionals brings creativity, precision, and 
              passion to every event we organize.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From intimate gatherings to large-scale corporate events, we've built our 
              reputation on reliability, innovation, and an unwavering commitment to 
              excellence.
            </p>
          </div>
          <div className="bg-gray-100 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-600">Visual content placeholder</p>
          </div>
        </div>

        {/* Our Mission */}
        <div className="bg-blue-50 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
          <p className="text-xl text-gray-700 text-center leading-relaxed">
            To transform visions into reality by providing seamless, innovative, 
            and personalized event planning services that exceed expectations.
          </p>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mx-auto mb-4">
                ⭐
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">Striving for perfection in every detail of your event</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl mx-auto mb-4">
                💡
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Creativity</h3>
              <p className="text-gray-600">Innovative solutions for unique and memorable events</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl mx-auto mb-4">
                🤝
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Reliability</h3>
              <p className="text-gray-600">Consistent delivery on our promises and commitments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;