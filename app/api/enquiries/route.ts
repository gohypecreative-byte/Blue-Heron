import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { formFields, type FormKind } from "../../form-fields";
import { walkthroughs } from "../../content";

export async function POST(request: Request) {
  const fail = (error: string, status = 400) => Response.json({ error }, { status });
  const length = Number(request.headers.get("content-length"));
  if (!length || length > 5_500_000) return fail("Please use a file under 5 MB.", 413);
  const data = await request.formData().catch(() => null);
  const kind = data?.get("kind");
  if (!data || typeof kind !== "string" || !Object.hasOwn(formFields, kind)) return fail("Please check the form and try again.");
  const record: Record<string, string | { name: string; content: string }> = {};
  for (const [label, type, , optional] of formFields[kind as FormKind]) {
    const value = data.get(label);
    if (type === "file") {
      if (optional && (value === null || (value instanceof File && !value.name && !value.size))) continue;
      const isContact = kind === "contact";
      const fileExtensions = isContact ? /\.(pdf|jpe?g|png|webp)$/i : /\.(pdf|docx?)$/i;
      if (!(value instanceof File) || !value.size || value.size > 5_000_000 || !fileExtensions.test(value.name)) {
        return fail(isContact ? "Please attach a PDF, JPEG, PNG or WebP file no larger than 5 MB." : "Please attach your CV as a PDF or Word document no larger than 5 MB.");
      }
      record[label] = { name: value.name, content: Buffer.from(await value.arrayBuffer()).toString("base64") };
      continue;
    }
    const field = typeof value === "string" ? value.trim() : "";
    if ((!optional && !field) || field.length > (type === "textarea" ? 5000 : 500) || (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field))) {
      return fail("Please check " + label + ".");
    }
    record[label] = field;
  }
  if (kind === "walkthrough") {
    const method = data.get("Walkthrough");
    if (typeof method !== "string" || !walkthroughs.includes(method)) return fail("Please select a walkthrough.");
    record.Walkthrough = method;
  }
  if (kind === "walkthrough" || kind === "contact") record.Updates = data.get("Updates") === "yes" ? "yes" : "no";

  const destination = process.env.BLUE_HERON_ENQUIRIES_DIR ?? (process.env.NODE_ENV === "development" ? ".enquiries" : "");
  if (!destination) return fail("Submissions are currently unavailable. Please try again later.", 503);
  const directory = resolve(/* turbopackIgnore: true */ destination);
  const publicRelative = relative(resolve("public"), directory);
  if (!publicRelative || (!isAbsolute(publicRelative) && publicRelative !== ".." && !publicRelative.startsWith(".." + sep))) {
    return fail("Submissions are currently unavailable. Please try again later.", 503);
  }
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(resolve(directory, randomUUID() + ".json"), JSON.stringify({ kind, receivedAt: new Date().toISOString(), fields: record }), { flag: "wx", mode: 0o600 });
    return Response.json({ received: true }, { status: 201 });
  } catch {
    return fail("Submissions are currently unavailable. Please try again later.", 503);
  }
}
