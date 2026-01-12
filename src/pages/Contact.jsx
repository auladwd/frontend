import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <p className="mb-6 text-base-content/70">
        Have a question or need help? Fill out the form below and we'll get back
        to you as soon as possible.
      </p>

      <form className="grid grid-cols-1 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className="input input-bordered w-full"
        />

        <input
          type="email"
          name="email"
          placeholder="Your email"
          className="input input-bordered w-full"
        />

        <textarea
          name="message"
          rows="6"
          placeholder="Your message"
          className="textarea textarea-bordered w-full"
        />

        <div>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
