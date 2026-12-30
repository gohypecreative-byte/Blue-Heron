"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { projects, roles, walkthroughs } from "./content";
import { formFields, type FormKind } from "./form-fields";

const labels = { walkthrough: "", site: "Submit in confidence", careers: "Send expression of interest", contact: "Send message", journal: "Subscribe" };
const options: Record<string, string[]> = {
  Project: projects.filter(({ name }) => !name.startsWith("[")).map(({ name }) => name),
  "I am": ["Buying a home to live in", "Buying as an investor"],
  "Area of interest": roles,
  "I’m enquiring about": ["Buying a home", "Selling land", "Partnering", "Careers"],
  "Preferred timing (optional)": ["As soon as possible", "Within 3 months", "Within 6 months", "Just exploring"],
};

function WalkthroughForm() {
  const search = useSearchParams();
  const selectedProject = projects.find(({ slug }) => slug === search.get("project"))?.name;
  return <Fields key={selectedProject} kind="walkthrough" selectedProject={selectedProject} />;
}

export function EnquiryForm({ kind }: { kind: FormKind }) {
  return kind === "walkthrough" ? <Suspense fallback={<Fields kind={kind} />}><WalkthroughForm /></Suspense> : <Fields kind={kind} />;
}

function Fields({ kind, selectedProject }: { kind: FormKind; selectedProject?: string }) {
  const [method, setMethod] = useState(walkthroughs[0]);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.set("kind", kind);
    setBusy(true);
    setFeedback("");
    try {
      const response = await fetch("/api/enquiries", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setSubmitted(true);
      setFeedback(kind === "walkthrough" ? "A member of our team calls to lock in a time that suits you." : kind === "journal" ? "You’re subscribed." : "Thank you. Your details have been received.");
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (submitted) return <div className="form-confirmation" role="status"><h3>{kind === "walkthrough" ? "We confirm." : feedback}</h3>{kind === "walkthrough" && <p>{feedback}</p>}</div>;

  return <form onSubmit={send} className={"enquiry-form form-" + kind}>
    {kind === "walkthrough" && <fieldset className="full method"><legend>How would you like to walk through?</legend><div className="grid cols-2">
      {walkthroughs.map((item, index) => <label key={item}><input type="radio" name="Walkthrough" value={item} checked={method === item} onChange={() => setMethod(item)} /><span><strong>{item}</strong><small>{index === 0 ? "Live guided video tour with plans and finishes. Join from anywhere." : "Private site or display visit with our development team."}</small></span></label>)}
    </div></fieldset>}
    {formFields[kind].map(([label, type, autoComplete, optional]) => <label key={label} className={type === "textarea" || type === "file" || label === "Site address" ? "full" : undefined}>
      {label === "Resume" ? "CV" : label}
      {type === "select" ? <select name={label} required={!optional} defaultValue={label === "Project" ? selectedProject ?? "" : ""}><option value="" disabled={!optional}>{kind === "contact" ? "Choose one" : "—"}</option>{options[label].map((option) => <option key={option}>{option}</option>)}</select> : type === "textarea" ? <textarea name={label} rows={4} required={!optional} maxLength={5000} /> : <input name={label} type={type} autoComplete={autoComplete} required={!optional} maxLength={type === "file" ? undefined : 500} accept={type === "file" ? kind === "contact" ? ".pdf,.jpg,.jpeg,.png,.webp" : ".pdf,.doc,.docx" : undefined} />}
    </label>)}
    {(kind === "walkthrough" || kind === "contact") && <label className="check full"><input type="checkbox" name="Updates" value="yes" /><span>{kind === "walkthrough" ? <>Keep me updated on Blue Heron releases. We never sell your details. See our <Link href="/privacy-policy">privacy policy</Link>.</> : "Send me news on upcoming Blue Heron projects."}</span></label>}
    <button className={"button " + (kind === "journal" ? "light" : "full")} disabled={busy}>{kind === "walkthrough" ? "Request my " + method.toLowerCase() : labels[kind]}</button>
    {feedback && <p className="full" role="alert">{feedback}</p>}
  </form>;
}
