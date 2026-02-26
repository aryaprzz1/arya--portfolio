'use client'

import React from "react"

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">Let's Connect</h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Open to discussing fullstack development, microservices architecture, real-time systems, and innovative solutions. Let's build something amazing together.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-mono text-primary mb-3 tracking-widest">EMAIL</h3>
              <a
                href="mailto:aryaprzz1@gmail.com"
                className="text-lg font-medium hover:text-primary transition-colors"
              >
                aryaprzz1@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-xs font-mono text-primary mb-3 tracking-widest">PHONE</h3>
              <a
                href="tel:9321676739"
                className="text-lg font-medium hover:text-primary transition-colors"
              >
                +91 9321676739
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-xs font-mono text-primary mb-4 tracking-widest">CONNECT ONLINE</h3>
            <div className="space-y-2">
              <a
                href="https://github.com/aryaprzz1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-primary/5 border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all group"
              >
                <svg className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span className="font-medium">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/aryaprz1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-primary/5 border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all group"
              >
                <svg className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.249-.129.597-.129.946v5.421h-3.554s.05-8.746 0-9.637h3.554v1.364c.429-.647 1.191-1.575 2.9-1.575 2.117 0 3.704 1.385 3.704 4.362v5.486zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.956.77-1.71 1.954-1.71 1.183 0 1.915.754 1.94 1.71 0 .951-.757 1.71-1.979 1.71zm1.581 11.597H3.715V9.815h3.203v10.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
                <span className="font-medium">LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/aryaprzz1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-primary/5 border border-border rounded-lg hover:bg-primary/10 hover:border-primary transition-all group"
              >
                <span className="w-5 h-5 text-primary font-bold group-hover:scale-110 transition-transform">&lt;/&gt;</span>
                <span className="font-medium">LeetCode</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:border-primary focus:bg-card/50 transition-all"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:border-primary focus:bg-card/50 transition-all"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:border-primary focus:bg-card/50 transition-all"
              placeholder="Project collaboration, job opportunity, etc."
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:border-primary focus:bg-card/50 transition-all resize-none"
              placeholder="Tell me about your project or opportunity..."
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all active:scale-95"
          >
            Send Message
          </button>

          {submitted && (
            <div className="p-4 bg-primary/15 border border-primary/40 rounded-lg text-sm text-primary font-medium">
              ✓ Thanks for reaching out! I'll get back to you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
