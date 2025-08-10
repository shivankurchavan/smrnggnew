import { Map } from 'lucide-react';

const Location = () => {
  return (
    <div className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      {/* Map Section */}
      <div className="flex flex-col items-center">
        <div className="flex gap-2 items-center mb-4 sm:mb-6">
          <div className="bg-blue-100 rounded-lg p-3">
            <Map className="h-6 w-6 text-blue-700" />
          </div>
          <h2 className="text-4xl sm:text-xl font-semibold text-gray-900">Our Location</h2>
        </div>
        
        <div className="w-full max-w-4xl bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15087.027168406274!2d73.08993031457331!3d19.030435714634546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e9d6cbd86579%3A0x1b52688f772ebd48!2sKalamboli%2C%20Panvel%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1754811850886!5m2!1sen!2sin" 
            className="w-full h-64 sm:h-96 lg:h-[500px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        
        <div className="mt-4 sm:mt-6 p-4 bg-blue-50 rounded-lg w-full max-w-4xl">
          <p className="text-sm sm:text-base text-blue-800">
            <strong>Note:</strong> Located in the heart of the industrial district with easy access 
            to major highways. Ample parking available for both regular vehicles and heavy equipment transport.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Location