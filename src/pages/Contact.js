import React from 'react';

const Contact = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-yellow-400">
    <h1 className="text-4xl font-bold text-white mb-4">Contact Sneha</h1>
    <p className="text-lg text-white max-w-xl mb-4">You can reach out via email at <a href="mailto:sneha@email.com" className="text-white underline">sneha@email.com</a> or use the form below.</p>
    <form className="flex flex-col gap-4 w-full max-w-md mx-auto">
      <input type="text" placeholder="Your Name" className="border p-2 rounded bg-white bg-opacity-20 text-white placeholder-white" />
      <input type="email" placeholder="Your Email" className="border p-2 rounded bg-white bg-opacity-20 text-white placeholder-white" />
      <textarea placeholder="Your Message" className="border p-2 rounded bg-white bg-opacity-20 text-white placeholder-white" rows={4} />
      <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700">Send</button>
    </form>
  </div>
);

export default Contact;
