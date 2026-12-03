"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type Faq = {
  id: number;
  question: string;
  answer: string;
  category: string;
  pageSlug: string;
  displayOrder: number;
  status: string;
};

type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string | null;
  company: string | null;
  country: string | null;
  service: string | null;
  image: string | null;
  approved: boolean;
  status: string;
};

export function FaqScreen() {
  const [tab, setTab] = useState<"questions" | "testimonials">("questions");
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const [faqForm, setFaqForm] = useState({
    question: "",
    answer: "",
    category: "general",
    pageSlug: "/",
  });
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null);

  const [quoteForm, setQuoteForm] = useState({
    quote: "",
    name: "",
    role: "",
    company: "",
    country: "",
    service: "",
  });
  const [editingQuote, setEditingQuote] = useState<Testimonial | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [faqResult, quoteResult] = await Promise.all([
      adminFetch<{ faqs: Faq[] }>("/api/admin/faqs"),
      adminFetch<{ testimonials: Testimonial[] }>("/api/admin/testimonials"),
    ]);

    if (!faqResult.ok) {
      setError(faqResult.message ?? "We could not load the questions.");
      setLoading(false);
      return;
    }
    if (!quoteResult.ok) {
      setError(quoteResult.message ?? "We could not load the testimonials.");
      setLoading(false);
      return;
    }

    setFaqs(faqResult.data?.faqs ?? []);
    setTestimonials(quoteResult.data?.testimonials ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveFaq(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const result = editingFaq
      ? await adminFetch(`/api/admin/faqs/${editingFaq.id}`, {
          method: "PATCH",
          json: faqForm,
        })
      : await adminFetch("/api/admin/faqs", { method: "POST", json: faqForm });

    setSaving(false);

    if (!result.ok) {
      setFormError(result.message ?? "The question could not be saved.");
      return;
    }

    setNotice("Saved.");
    setEditingFaq(null);
    setFaqForm({ question: "", answer: "", category: "general", pageSlug: "/" });
    void load();
  }

  async function removeFaq(faq: Faq) {
    const result = await adminFetch(`/api/admin/faqs/${faq.id}`, {
      method: "DELETE",
    });
    if (!result.ok) {
      setError(result.message ?? "That question could not be removed.");
      setConfirmId(null);
      return;
    }
    setNotice("The question was removed.");
    setConfirmId(null);
    void load();
  }

  async function saveQuote(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const result = editingQuote
      ? await adminFetch(`/api/admin/testimonials/${editingQuote.id}`, {
          method: "PATCH",
          json: quoteForm,
        })
      : await adminFetch("/api/admin/testimonials", {
          method: "POST",
          json: quoteForm,
        });

    setSaving(false);

    if (!result.ok) {
      setFormError(result.message ?? "The testimonial could not be saved.");
      return;
    }

    setNotice("Saved.");
    setEditingQuote(null);
    setQuoteForm({
      quote: "",
      name: "",
      role: "",
      company: "",
      country: "",
      service: "",
    });
    void load();
  }

  async function setApproval(testimonial: Testimonial, approved: boolean) {
    const result = await adminFetch(`/api/admin/testimonials/${testimonial.id}`, {
      method: "PATCH",
      json: { approved },
    });

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice(
      approved
        ? "The quote is approved and can now be published."
        : "The approval was withdrawn. The quote is hidden from the website.",
    );
    void load();
  }

  async function setStatus(testimonial: Testimonial, status: string) {
    const result = await adminFetch(`/api/admin/testimonials/${testimonial.id}`, {
      method: "PATCH",
      json: { status },
    });

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice(
      status === "published"
        ? "The quote is now published on the website."
        : "The quote is hidden from the website.",
    );
    void load();
  }

  async function removeQuote(testimonial: Testimonial) {
    const result = await adminFetch(`/api/admin/testimonials/${testimonial.id}`, {
      method: "DELETE",
    });
    if (!result.ok) {
      setError(result.message ?? "That quote could not be removed.");
      setConfirmId(null);
      return;
    }
    setNotice("The quote was removed.");
    setConfirmId(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Questions & testimonials"
        description="The answers you give, and the words your clients put their name to."
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("questions")}
          className={`inline-flex h-11 items-center rounded-full border px-5 text-[13.5px] font-semibold transition-colors ${
            tab === "questions"
              ? "border-brand-blue bg-brand-blue text-white"
              : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
          }`}
        >
          Questions ({faqs.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("testimonials")}
          className={`inline-flex h-11 items-center rounded-full border px-5 text-[13.5px] font-semibold transition-colors ${
            tab === "testimonials"
              ? "border-brand-blue bg-brand-blue text-white"
              : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
          }`}
        >
          Testimonials ({testimonials.length})
        </button>
      </div>

      {error ? (
        <AdminErrorState message={error} onRetry={() => void load()} />
      ) : null}
      {notice ? (
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-brand-teal/30 bg-brand-teal/[0.06] px-4 py-3">
          <p className="text-[13px] text-ink">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[12px] font-semibold text-brand-slate hover:text-ink"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {tab === "questions" ? (
        <>
          <AdminCard
            title={editingFaq ? "Edit this question" : "Add a question"}
            actions={
              editingFaq ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingFaq(null);
                    setFaqForm({
                      question: "",
                      answer: "",
                      category: "general",
                      pageSlug: "/",
                    });
                  }}
                  className="text-[12.5px] font-semibold text-brand-slate hover:text-ink"
                >
                  Cancel
                </button>
              ) : undefined
            }
          >
            <form onSubmit={saveFaq} className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="faq-question"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Question
                </label>
                <input
                  id="faq-question"
                  value={faqForm.question}
                  onChange={(event) =>
                    setFaqForm((current) => ({
                      ...current,
                      question: event.target.value,
                    }))
                  }
                  required
                  maxLength={500}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="faq-answer"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Answer
                </label>
                <textarea
                  id="faq-answer"
                  value={faqForm.answer}
                  onChange={(event) =>
                    setFaqForm((current) => ({
                      ...current,
                      answer: event.target.value,
                    }))
                  }
                  required
                  rows={5}
                  maxLength={5000}
                  className={textareaClass}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="faq-category"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Group
                  </label>
                  <input
                    id="faq-category"
                    value={faqForm.category}
                    onChange={(event) =>
                      setFaqForm((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="faq-page"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Show on which page
                  </label>
                  <input
                    id="faq-page"
                    value={faqForm.pageSlug}
                    onChange={(event) =>
                      setFaqForm((current) => ({
                        ...current,
                        pageSlug: event.target.value,
                      }))
                    }
                    placeholder="/ for the homepage"
                    className={inputClass}
                  />
                </div>
              </div>

              {formError ? (
                <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : editingFaq ? "Save changes" : "Add question"}
              </button>
            </form>
          </AdminCard>

          <AdminCard title="Your questions">
            {loading ? (
              <div className="space-y-2 p-5">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="h-12 animate-pulse rounded-xl bg-brand-cloud" />
                ))}
              </div>
            ) : faqs.length === 0 ? (
              <AdminEmptyState
                title="No questions yet"
                description="Add the questions your visitors ask most, so they can find the answer straight away."
              />
            ) : (
              <ul className="divide-y divide-brand-line">
                {faqs.map((faq) => (
                  <li
                    key={faq.id}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-ink">
                        {faq.question}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-brand-slate">
                        {faq.answer}
                      </p>
                      <p className="mt-1.5 text-[11.5px] text-brand-slate">
                        {faq.pageSlug} · {faq.category}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <StatusPill
                        label={faq.status}
                        tone={faq.status === "published" ? "positive" : "neutral"}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFaq(faq);
                          setFaqForm({
                            question: faq.question,
                            answer: faq.answer,
                            category: faq.category,
                            pageSlug: faq.pageSlug,
                          });
                          setFormError(null);
                        }}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                      >
                        Edit
                      </button>
                      {confirmId === faq.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void removeFaq(faq)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-magenta px-4 text-[12.5px] font-semibold text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            className="inline-flex h-10 items-center rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink"
                          >
                            Keep
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(faq.id)}
                          aria-label={`Remove ${faq.question}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </>
      ) : (
        <>
          <div className="rounded-2xl border border-brand-line bg-white px-4 py-3 text-[13px] leading-relaxed text-brand-slate">
            Only publish a quote once you have written permission to use it. A
            quote stays hidden until you approve it, and approving it is the
            moment you confirm that permission.
          </div>

          <AdminCard
            title={editingQuote ? "Edit this testimonial" : "Add a testimonial"}
            actions={
              editingQuote ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingQuote(null);
                    setQuoteForm({
                      quote: "",
                      name: "",
                      role: "",
                      company: "",
                      country: "",
                      service: "",
                    });
                  }}
                  className="text-[12.5px] font-semibold text-brand-slate hover:text-ink"
                >
                  Cancel
                </button>
              ) : undefined
            }
          >
            <form onSubmit={saveQuote} className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-text"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  What the client said
                </label>
                <textarea
                  id="quote-text"
                  value={quoteForm.quote}
                  onChange={(event) =>
                    setQuoteForm((current) => ({
                      ...current,
                      quote: event.target.value,
                    }))
                  }
                  required
                  rows={4}
                  maxLength={3000}
                  className={textareaClass}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-name"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="quote-name"
                    value={quoteForm.name}
                    onChange={(event) =>
                      setQuoteForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    required
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-company"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Company
                  </label>
                  <input
                    id="quote-company"
                    value={quoteForm.company}
                    onChange={(event) =>
                      setQuoteForm((current) => ({
                        ...current,
                        company: event.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-country"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Country
                  </label>
                  <input
                    id="quote-country"
                    value={quoteForm.country}
                    onChange={(event) =>
                      setQuoteForm((current) => ({
                        ...current,
                        country: event.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-service"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Service
                  </label>
                  <input
                    id="quote-service"
                    value={quoteForm.service}
                    onChange={(event) =>
                      setQuoteForm((current) => ({
                        ...current,
                        service: event.target.value,
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {formError ? (
                <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : editingQuote ? "Save changes" : "Add testimonial"}
              </button>
            </form>
          </AdminCard>

          <AdminCard title="Client quotes">
            {loading ? (
              <div className="space-y-2 p-5">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="h-12 animate-pulse rounded-xl bg-brand-cloud" />
                ))}
              </div>
            ) : testimonials.length === 0 ? (
              <AdminEmptyState
                title="No testimonials yet"
                description="Add a quote from a client once they have given you written permission to publish it."
              />
            ) : (
              <ul className="divide-y divide-brand-line">
                {testimonials.map((testimonial) => (
                  <li
                    key={testimonial.id}
                    className="space-y-3 px-5 py-4"
                  >
                    <blockquote className="text-[13.5px] leading-relaxed text-ink">
                      “{testimonial.quote}”
                    </blockquote>
                    <p className="text-[12.5px] text-brand-slate">
                      {testimonial.name}
                      {testimonial.role ? `, ${testimonial.role}` : ""}
                      {testimonial.company ? ` — ${testimonial.company}` : ""}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <StatusPill
                        label={testimonial.approved ? "Approved" : "Not approved"}
                        tone={testimonial.approved ? "positive" : "warning"}
                      />
                      <StatusPill
                        label={testimonial.status === "published" ? "On the website" : "Hidden"}
                        tone={
                          testimonial.status === "published" ? "positive" : "neutral"
                        }
                      />
                      <button
                        type="button"
                        onClick={() => void setApproval(testimonial, !testimonial.approved)}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                      >
                        {testimonial.approved ? "Withdraw approval" : "Approve"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void setStatus(
                            testimonial,
                            testimonial.status === "published" ? "draft" : "published",
                          )
                        }
                        disabled={!testimonial.approved}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
                      >
                        {testimonial.status === "published"
                          ? "Hide from the website"
                          : "Publish on the website"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingQuote(testimonial);
                          setQuoteForm({
                            quote: testimonial.quote,
                            name: testimonial.name,
                            role: testimonial.role ?? "",
                            company: testimonial.company ?? "",
                            country: testimonial.country ?? "",
                            service: testimonial.service ?? "",
                          });
                          setFormError(null);
                        }}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                      >
                        Edit
                      </button>
                      {confirmId === testimonial.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void removeQuote(testimonial)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-magenta px-4 text-[12.5px] font-semibold text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            className="inline-flex h-10 items-center rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink"
                          >
                            Keep
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(testimonial.id)}
                          aria-label={`Remove the quote from ${testimonial.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </>
      )}
    </div>
  );
}
