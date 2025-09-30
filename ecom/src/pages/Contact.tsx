import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronDown,
  CircleCheck,
  MessageCircle,
  FileText,
} from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all items. Products must be unused and in their original packaging. Contact our support team to initiate a return.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 3-7 business days within Ethiopia. International shipping may take 7-14 days depending on the destination. You'll receive a tracking number once your order ships.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship to most countries worldwide. Shipping rates and delivery times vary by location. Check our shipping policy for more details or contact support for specific countries.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit cards (Visa, MasterCard), PayPal, and local payment methods like mobile money in Ethiopia. All transactions are secure and encrypted.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order has shipped, you'll receive an email with a tracking number. You can track your package directly through our website in the 'My Orders' section or via the carrier's website.",
  },
];

const Contact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto">
          We're here to help. Get in touch with our team for any questions or
          support you need.
        </p>
      </div>

      {/* Get in Touch Section - Full Width */}
      <div className="!bg-white w-full py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold !text-gray-900 dark:text-white mb-2">
              Get in Touch
            </h2>
            <p className="text-2xl !text-gray-600 dark:text-gray-300">
              Multiple ways to reach us
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email Card */}
            <div className="!bg-gray-100 dark:bg-gray-800 p-12 rounded-xl shadow-xl border !border-gray-100 dark:border-gray-700 text-center">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-12" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Email
              </h3>
              <p className="!text-gray-600 dark:text-gray-300 mb-2">
                support@b-shop.com
              </p>
              <p className="text-md !text-gray-500 dark:text-gray-400">
                Send us email and we'll respond within 24 hours
              </p>
            </div>

            {/* Phone Card */}
            <div className="!bg-gray-100 dark:bg-gray-800 p-12 rounded-xl shadow-xl border !border-gray-100 dark:border-gray-700 text-center">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-12" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Phone
              </h3>
              <p className="!text-gray-600 dark:text-gray-300 mb-2">
                +251 999 999 999
              </p>
              <p className="text-md text-gray-500 dark:text-gray-400">
                Mon - Fri 9AM - 5PM EST
              </p>
            </div>

            {/* Address Card */}
            <div className="!bg-gray-100 dark:bg-gray-800 p-12 rounded-xl shadow-xl border !border-gray-100 dark:border-gray-700 text-center">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-12" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Address
              </h3>
              <p className="!text-gray-600 dark:text-gray-300 mb-2">
                Addis Ababa, Ethiopia
              </p>
              <p className="text-md !text-gray-500 dark:text-gray-400">
                Come visit our team
              </p>
            </div>

            {/* Business Hours Card */}
            <div className="!bg-gray-100 dark:bg-gray-800 p-12 rounded-xl shadow-xl border !border-gray-100 dark:border-gray-700 text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-12" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Business Hours
              </h3>
              <p className="!text-gray-600 dark:text-gray-300 mb-2">
                Mon - Fri 9AM - 5PM
              </p>
              <p className="text-md !text-gray-500 dark:text-gray-400">
                Sun: Closed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="!bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="!bg-white dark:bg-gray-800 rounded-xl shadow-xl p-12 border !border-gray-100 dark:border-gray-700">
              <div className="text-center mb-8">
                <h3 className="text-4xl font-bold !text-gray-900 dark:text-white mb-2">
                  Send us a message
                </h3>
                <p className="!text-gray-600 text-lg dark:text-gray-300">
                  Fill out the form and we'll get back to you as soon as
                  possible
                </p>
              </div>
              <form className="space-y-6">
                <div>
                  <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg !bg-white !border-black dark:border-gray-600 !text-gray-900 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg !bg-white !border-black dark:border-gray-600 !text-gray-900 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium !text-gray-900 dark:text-white">
                    Subject
                  </label>
                  <select className="w-full p-3 border !border-black dark:border-gray-600 rounded-lg !bg-white dark:bg-gray-700 !text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                    <option>General Inquiry</option>
                    <option>Support</option>
                    <option>Sales</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2 font-medium !text-gray-900 dark:text-white">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Your message"
                    className="w-full border !border-black dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 !bg-white dark:bg-gray-700 !text-gray-900 dark:text-white resize-none"
                  ></textarea>
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-lg py-6 font-semibold flex items-center justify-center space-x-3"
                >
                  <Send className="w-7 h-7" />
                  <span>Send Message</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 !bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold !text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-2xl !text-gray-900 dark:text-gray-300">
              Find answers to common questions about our products and services
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="!bg-gray-100 dark:bg-gray-700 rounded-xl shadow-xl mx-2 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <h3 className="text-2xl font-semibold !text-gray-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="!text-gray-900 text-xl dark:text-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Need More Help Section */}
      <div className="py-16 !bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold !text-gray-900 dark:text-white mb-4">
              Need More Help?
            </h2>
            <p className="text-2xl !text-gray-900 dark:text-gray-300">
              Explore our resources
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Help Center Card */}
            <div className="!bg-white dark:bg-gray-700 rounded-xl shadow-xl p-12 text-center border !border-gray-100 dark:border-gray-600">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <CircleCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Help Center
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 mb-4">
                Browse help articles and guides
              </p>
              <Button
                variant="outline"
                className="
  w-full 
  border 
  !border-blue-600 
  bg-white 
  text-blue-600 
  hover:bg-gradient-to-r 
  hover:from-blue-600 
  hover:to-purple-600 
  hover:text-white
"
              >
                Browse Help Center
              </Button>
            </div>

            {/* Live Chat Card */}
            <div className="!bg-white dark:bg-gray-700 rounded-xl shadow-mxl p-12 text-center border !border-gray-100 dark:border-gray-600">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Live Chat
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 mb-4">
                Chat with support in real-time
              </p>
              <Button
                variant="outline"
                className="
  w-full 
  border 
  !border-blue-600
  bg-white 
  text-blue-600 
  hover:bg-gradient-to-r 
  hover:from-blue-600 
  hover:to-purple-600 
  hover:text-white
"
              >
                Start Chat
              </Button>
            </div>

            {/* Technical Documentation Card */}
            <div className="!bg-white dark:bg-gray-700 rounded-xl shadow-xl p-12 text-center border !border-gray-100 dark:border-gray-600">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Technical Documentation
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 mb-4">
                Technical Documentation & API
              </p>
              <Button
                variant="outline"
                className="
  w-full 
  border 
  !border-blue-600 
  bg-white 
  text-blue-600 
  hover:bg-gradient-to-r 
  hover:from-blue-600 
  hover:to-purple-600 
  hover:text-white
"
              >
                View Docs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
