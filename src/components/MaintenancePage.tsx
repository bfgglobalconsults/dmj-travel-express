"use client"
import React from 'react'
import Image from 'next/image'

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/assets/dmj-logo.png"
            alt="DMJ Logo"
            width={200}
            height={200}
            className="mx-auto"
            priority
          />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Site Under Construction
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We&apos;re working hard to bring you something amazing. Our website is currently
            undergoing maintenance and improvements.
          </p>

          {/* Construction Icon */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 rounded-full">
              <svg
                className="w-10 h-10 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
          </div>

          {/* Status Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">What&apos;s Happening?</h2>
            <p className="text-blue-800">
              We&apos;re upgrading our systems, improving performance, and adding exciting new
              features to better serve you.
            </p>
          </div>

          {/* Contact Information */}
          <div className="text-gray-600">
            <p className="mb-4">
              <strong>Expected completion:</strong> Coming Soon
            </p>
            <p>
              Need immediate assistance? Please contact us at{' '}
              <a href="mailto:info@dmjtravelexpress.com" className="text-blue-600 hover:text-blue-800 underline">
                info@dmjtravelexpress.com
              </a>
            </p>
          </div>

          {/* Animated Progress Bar */}
          {/* <div className="mt-8">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-pulse"
                style={{ width: '75%' }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Progress: 75% Complete</p>
          </div> */}
        </div>

        {/* Footer */}
        <div className="mt-8 text-gray-500 text-sm">
          <p>Thank you for your patience and understanding.</p>
        </div>
      </div>
    </div>
  )
}
