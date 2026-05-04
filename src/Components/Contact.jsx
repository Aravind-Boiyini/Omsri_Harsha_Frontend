import React from "react";
import { MapPin, PhoneCall, Mail } from "lucide-react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Contact() {
    return (
        <div>
            <section className="bg-[#f3f1ed]  px-6 md:px-16 lg:px-24 py-16">
                <div className="max-w-5xl">
                    {/* Subtitle */}
                    <p className="text-sm tracking-[0.25em] uppercase text-[#b66a15] mb-4">
                        Connect With Us
                    </p>

                    {/* Title */}
                    <h1 className="text-2xl md:text-xl font-serif text-[#0e1b18] leading-tight mb-3">
                        Get in Touch
                    </h1>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed max-w-3xl mb-10">
                        Whether you are looking for your dream home or a strategic
                        investment, our experts are here to guide you through every step of
                        the journey.
                    </p>

                    {/* Contact Info */}
                    <div className="space-y-10">

                        <div className="flex items-start gap-6">
                            <div className="w-13 h-13 rounded-xl bg-[#f2cda9] flex items-center justify-center">
                                <MapPin className="w-6 h-6 text-[#2f1b0e]" />
                            </div>

                            <div>
                                <h3 className="text-md font-serif text-[#2a231d] mb-2">
                                    Our Office
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    123 Heritage Lane, Bengaluru, Karnataka, India 560001
                                </p>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start gap-6">
                            <div className="w-13 h-13 rounded-xl bg-[#f2cda9] flex items-center justify-center">
                                <PhoneCall className="w-6 h-6 text-[#2f1b0e]" />
                            </div>

                            <div>
                                <h3 className="text-md font-serif text-[#2a231d] mb-2">
                                    Phone Number
                                </h3>
                                <a href="tel:+919346858826"><p className="text-gray-600 text-sm">+91 93468 58826</p></a>
                                <a href="tel:+919876543210"><p className="text-gray-600 text-sm">+91 98765 43210</p></a>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-start gap-6">
                            <div className="w-13 h-13 rounded-xl bg-[#f2cda9] flex items-center justify-center">
                                <Mail className="w-6 h-6 text-[#2f1b0e]" />
                            </div>

                            <div>
                                <h3 className="text-md font-serif text-[#2a231d] mb-2">
                                    Email Address
                                </h3>
                                <a
                                    href="mailto:omsriharshainfradevelopers@gmail.com"
                                    className="text-gray-600 text-sm"
                                >
                                    omsriharshainfradevelopers@gmail.com
                                </a>
                                {/* <p className="text-gray-600 text-sm">
                                    sales@omshreeharsha.com
                                </p> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#f3f1ed] px-6 py-6">
                <div className="w-full  rounded-2xl overflow-hidden border border-gray-300 shadow-sm">
                    <MapContainer
                        center={[20.5937, 78.9629]}   // India Center
                        zoom={5}
                        scrollWheelZoom={false}
                        className="w-full h-[350px]"
                    >
                        <TileLayer
                            attribution="&copy; OpenStreetMap contributors"
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                    </MapContainer>
                </div>
            </section>

            <section className="bg-[#f3f1ed] flex items-center justify-center px-6 py-4">
                <div className="w-full max-w-5xl bg-[#f8f7f4] border border-gray-300 rounded-2xl p-14 shadow-sm">

                    {/* Row 1 */}
                    <div className="grid md:grid-cols-2 gap-5 mb-5">

                        {/* Full Name */}
                        <div>
                            <label className="block text-xs font-semibold tracking-[0.18em] uppercase text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full h-12 rounded-lg border border-gray-300 bg-[#f1f0ec] px-4 text-sm text-gray-500 outline-none focus:ring-1 focus:ring-[#0d2624]"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-xs font-semibold tracking-[0.18em] uppercase text-gray-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                type="text"
                                placeholder="+91 00000 00000"
                                className="w-full h-12 rounded-lg border border-gray-300 bg-[#f1f0ec] px-4 text-sm text-gray-500 outline-none focus:ring-1 focus:ring-[#0d2624]"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="mb-5">
                        <label className="block text-xs font-semibold tracking-[0.18em] uppercase text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="john@example.com"
                            className="w-full h-12 rounded-lg border border-gray-300 bg-[#f1f0ec] px-4 text-sm text-gray-500 outline-none focus:ring-1 focus:ring-[#0d2624]"
                        />
                    </div>

                    {/* Message */}
                    <div className="mb-6">
                        <label className="block text-xs font-semibold tracking-[0.18em] uppercase text-gray-700 mb-2">
                            Message
                        </label>

                        <textarea
                            rows="4"
                            placeholder="Tell us about your requirements..."
                            className="w-full rounded-lg border border-gray-300 bg-[#f1f0ec] px-4 py-3 text-sm text-gray-500 outline-none resize-none focus:ring-1 focus:ring-[#0d2624]"
                        ></textarea>
                    </div>

                    {/* Bottom */}
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <button className="bg-[#041d1d] hover:bg-[#0a2b2b] text-[#d28a1b] px-8 h-12 rounded-lg text-sm font-medium shadow-md transition">
                            Submit Inquiry
                        </button>

                        <p className="text-gray-600 text-sm">
                            Our team typically responds within{" "}
                            <span className="text-[#b66a15] font-medium">24 hours.</span>
                        </p>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Contact;