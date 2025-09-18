 import React from "react";

const teamMembers = [
  {
    name: "Aman Kumar",
    role: "Founder & CEO",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Tanish Verma",
    role: "Lead Developer",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Riya Singh",
    role: "UI/UX Designer",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Karan Patel",
    role: "Marketing Head",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
  },
];

const stats = [
  { label: "Products Listed", value: "500+" },
  { label: "Happy Customers", value: "10k+" },
  { label: "Orders Delivered", value: "20k+" },
  { label: "Team Members", value: "15+" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white">
       
      <section className="bg-indigo-600/20 backdrop-blur-xl py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Shopverse</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Shopverse is dedicated to bringing the best online shopping experience with high-quality products, fast delivery, and exceptional customer service.
          </p>
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-slate-300 mb-6">
            Our mission at Shopverse is to make online shopping seamless, enjoyable, and accessible for everyone, while ensuring quality and reliability.
          </p>
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-slate-300">
            We envision Shopverse as the go-to destination for customers seeking a wide variety of products, transparent pricing, and a trustworthy shopping experience.
          </p>
        </div>
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1581091870625-7c1c2e4b0b80?auto=format&fit=crop&w=600&q=80"
            alt="Shopverse vision"
            className="rounded-2xl shadow-xl w-full max-w-md"
          />
        </div>
      </section>

       
      <section className="bg-white/5 backdrop-blur-xl py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Meet the Shopverse Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6 text-center hover:bg-indigo-600/20 transition">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-indigo-500/30"
                />
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-indigo-200 mt-2">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       
      <section className="max-w-7xl mx-auto px-4 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white/10 rounded-2xl p-6 hover:bg-indigo-600/20 transition">
            <h3 className="text-4xl font-bold">{stat.value}</h3>
            <p className="text-slate-300 mt-2">{stat.label}</p>
          </div>
        ))}
      </section>

      
      <section className="bg-indigo-600/20 backdrop-blur-xl py-16 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Shopverse Today</h2>
          <p className="text-slate-200 mb-8 max-w-2xl mx-auto">
            Whether you’re a customer, partner, or future team member, Shopverse invites you to explore, connect, and grow with us.
          </p>
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold transition">
            Contact Shopverse
          </button>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
