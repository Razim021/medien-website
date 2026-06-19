"use client";

import React, { useState } from "react";
import { Briefcase, Download, LockKeyhole, Mail, RefreshCw } from "lucide-react";

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status?: string;
  created_at?: string;
};

type CareerApplication = {
  id: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  role: string;
  description: string;
  cv_name?: string;
  cv_download_url?: string | null;
  status?: string;
  created_at?: string;
};

type AdminData = {
  contacts: ContactSubmission[];
  applications: CareerApplication[];
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const loadSubmissions = async () => {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/submissions", {
        headers: password ? { "x-admin-password": password } : undefined,
        cache: "no-store",
        credentials: "same-origin",
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Could not load submissions.");
        return;
      }

      setData(result);
      setPassword("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not load submissions."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "No date";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Invalid date";

    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  };

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-blue font-semibold mb-3">
                <LockKeyhole className="w-4 h-4" />
                Admin Portal
              </div>
              <h1 className="text-3xl font-bold text-navy-900">Submissions</h1>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Admin password"
                className="w-full sm:w-64 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-blue text-navy-900"
              />
              <button
                type="button"
                onClick={loadSubmissions}
                disabled={isLoading || (!password && !data)}
                className="px-5 py-3 bg-brand-blue text-white font-semibold rounded-lg flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                Load
              </button>
            </div>
          </div>
          {error && <p className="mt-4 text-brand-red font-medium">{error}</p>}
        </section>

        {data && (
          <>
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-brand-blue" />
                <h2 className="text-2xl font-bold text-navy-900">Get in Touch</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {data.contacts.map((contact) => (
                  <article key={contact.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-navy-900">{contact.name}</h3>
                        <p className="text-sm text-gray-500">{formatDate(contact.created_at)}</p>
                      </div>
                      <span className="text-xs uppercase tracking-wide bg-brand-blue/10 text-brand-blue px-2 py-1 rounded">
                        {contact.status || "new"}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-gray-700">
                      <p><strong>Email:</strong> {contact.email}</p>
                      <p><strong>Phone:</strong> {contact.phone}</p>
                      <p><strong>Service:</strong> {contact.service}</p>
                    </div>
                    <p className="mt-4 text-gray-700 whitespace-pre-wrap">{contact.message}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-brand-blue" />
                <h2 className="text-2xl font-bold text-navy-900">Careers</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {data.applications.map((application) => (
                  <article key={application.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-navy-900">
                          {application.name} {application.surname}
                        </h3>
                        <p className="text-sm text-gray-500">{formatDate(application.created_at)}</p>
                      </div>
                      <span className="text-xs uppercase tracking-wide bg-brand-blue/10 text-brand-blue px-2 py-1 rounded">
                        {application.status || "new"}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-gray-700">
                      <p><strong>Email:</strong> {application.email}</p>
                      <p><strong>Phone:</strong> {application.phone}</p>
                      <p><strong>Role:</strong> {application.role}</p>
                    </div>
                    <p className="mt-4 text-gray-700 whitespace-pre-wrap">{application.description}</p>
                    {application.cv_download_url && (
                      <a
                        href={application.cv_download_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-brand-blue font-semibold"
                      >
                        <Download className="w-4 h-4" />
                        {application.cv_name || "Download CV"}
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
