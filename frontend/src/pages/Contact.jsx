
const contacts = [
  {
    title: 'Email',
    description: 'Get in touch directly.',
    icon: '✉',
    link: 'mailto:dbrody112@gmail.com',
  },
  {
    title: 'LinkedIn',
    description: 'Connect professionally.',
    icon: 'in',
    link: 'https://www.linkedin.com/in/dan-brody-43b378173/',
  },
  {
    title: 'GitHub',
    description: 'Explore my projects and code.',
    icon: '⌘',
    link: 'https://github.com/dbrody112',
  },
];

export default function Contact() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Section heading */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Get In Touch
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          Let's Connect.
        </h1>

        <p className="text-lg text-gray-500 mt-6 max-w-2xl leading-relaxed">
          Interested in collaborating, discussing research, or exploring
          opportunities? I'd be happy to hear from you.
        </p>
      </div>

      {/* Contact options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
        {contacts.map((contact, index) => (
          <a
            href={contact.link}
            key={index}
            target={contact.title === 'Email' ? undefined : '_blank'}
            rel={contact.title === 'Email' ? undefined : 'noopener noreferrer'}
            className="group border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-[#202c3c] text-white flex items-center justify-center text-xl font-semibold mb-6">
              {contact.icon}
            </div>

            <h2 className="text-xl font-semibold text-[#202c3c] group-hover:text-slate-500 transition-colors">
              {contact.title}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {contact.description}
            </p>

            <span className="inline-block text-sm font-medium text-[#202c3c] mt-5">
              Connect →
            </span>
          </a>
        ))}
      </div>

      {/* Contact message */}
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold text-[#202c3c]">
          Send a Message
        </h2>

        <p className="text-gray-500 mt-3 mb-8">
          Have a question or an opportunity in mind? Feel free to reach out.
        </p>

        <form
          action="https://formsubmit.co/228f11903e37903359a1abaab9919f4c"
          method="POST"
          className="space-y-6"
        >
          <input type="hidden" name="_subject" value="New Portfolio Message" />
          <input type="hidden" name="_captcha" value="true" />

          <div>
            <label className="block text-sm font-medium text-[#202c3c] mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#202c3c] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#202c3c] mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Your email address"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#202c3c] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#202c3c] mb-2">
              Message
            </label>
            <textarea
              name="message"
              required
              rows="6"
              placeholder="Write your message..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#202c3c] transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-[#202c3c] text-white px-8 py-3 rounded-lg font-medium
           transition-all duration-300 ease-in-out
           hover:bg-slate-700 hover:shadow-lg hover:-translate-y-1
           active:translate-y-0 active:scale-95
           disabled:opacity-50 disabled:cursor-not-allowed
           disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            Send Message →
          </button>
        </form>
      </div>

    </main>
  );
}
