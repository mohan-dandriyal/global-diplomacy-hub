
"use client";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { useState, type FormEvent } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

import { ContactData } from "@/types/template.type";

const mapAddress = encodeURIComponent(ContactData.contactInfo.address);
const mapEmbedUrl = `https://maps.google.com/maps?q=${mapAddress}&z=15&output=embed`;

const iconMap: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
  clock: Clock,
};

const inputClassName = `
  min-h-12 w-full rounded-xl
  border border-[#d6e2f0] bg-[#f7faff]
  px-3.5 py-2.5 font-sans text-sm
  text-primary outline-none
  placeholder:text-[#64748b]
  transition-colors duration-300
  focus:border-[#315d95]
  focus:ring-2 focus:ring-[#315d95]/20
`;

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { subtitle, title, description, items, form } =
    ContactData;

  // Contact Form Submission
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const formElement = event.currentTarget;

    const formData = new FormData(formElement);

    const payload = Object.fromEntries(formData.entries());

    try {
      setStatus("submitting");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        setErrorMessage(error?.message || "Unable to send your enquiry. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      formElement.reset();
    } catch {
      setErrorMessage("Unable to send your enquiry. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-24
      overflow-hidden bg-[#edf4ff]
      section-spacing"
    >
      <Container>
        <div
          className="grid overflow-hidden rounded-[2rem] border border-[#d5e2f2]
          bg-white shadow-[0_18px_52px_rgba(20,42,75,0.10)]
          lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)]"
        >
          <div
            data-scroll-reveal
            className="relative isolate flex flex-col justify-center overflow-hidden
            bg-[radial-gradient(ellipse_at_top_left,#355f96,#142a4b_75%)]
            p-6 text-white sm:p-9 xl:p-12"
          >
            <SectionHeader
              id="contact-title"
              tone="dark"
              subtitle={subtitle}
              title={title}
              description={description}
            />

            {/* Contact Details */}
            <div className="mt-7 flex flex-col gap-4 border-t border-white/20 pt-6">
              {items.map((item) => {
                const Icon = iconMap[item.icon] ?? MapPin;

                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-3"
                  >
                    {/* Icon */}
                    <div
                      className="flex h-10 w-10 shrink-0
                      items-center justify-center rounded-lg
                      bg-white/12 text-[#c7dfff]"
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <h3
                        className="mb-1 font-sans text-xs
                        font-semibold uppercase
                        tracking-wide text-white"
                      >
                        {item.label}
                      </h3>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words font-sans
                          text-sm leading-relaxed
                          text-blue-100 underline-offset-4 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="font-sans text-sm
                          leading-relaxed text-blue-100"
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            data-scroll-reveal
            className="flex flex-col bg-white p-6 sm:p-9 xl:p-12"
          >
            <h3
              className="mb-5 font-heading text-2xl
              font-bold text-primary"
            >
              {form.title}
            </h3>

            <form
              onSubmit={handleSubmit}
              className="grid flex-1 content-start gap-4 sm:grid-cols-2"
            >
              {form.fields.map((field) => {
                const fieldId = `contact-${field.name}`;

                return (
                  <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : "min-w-0"}>
                    <label
                      htmlFor={fieldId}
                      className="mb-2 block text-sm font-semibold text-primary"
                    >
                      {field.placeholder.replace("*", "").trim()}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        id={fieldId}
                        name={field.name}
                        placeholder={field.placeholder}
                        required={field.required}
                        rows={4}
                        className={`${inputClassName}
                          min-h-[110px] resize-y`}
                      />
                    ) : field.type === "select" ? (
                      <div className="relative">
                        <select
                          id={fieldId}
                          name={field.name}
                          required={field.required}
                          defaultValue=""
                          className={`${inputClassName}
                            cursor-pointer appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            {field.placeholder}
                          </option>

                          {field.options?.map((option) => (
                            <option
                              key={option}
                              value={option}
                            >
                              {option}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className="pointer-events-none
                          absolute right-3.5 top-1/2
                          -translate-y-1/2 text-primary"
                        />
                      </div>
                    ) : (
                      <input
                        id={fieldId}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        required={field.required}
                        autoComplete={
                          field.name === "fullName"
                            ? "name"
                            : field.name === "email"
                              ? "email"
                              : field.type === "tel"
                                ? "tel"
                                : undefined
                        }
                        className={inputClassName}
                      />
                    )}
                  </div>
                );
              })}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={
                  reduceMotion ? undefined : { y: -2 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.98 }
                }
                className="group mt-auto inline-flex
                min-h-[46px] w-full cursor-pointer
                items-center justify-center gap-2.5
                rounded-xl bg-[#17477d] px-5 py-3
                font-sans text-sm font-bold text-white hover:bg-[#142a4b]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17477d]
                sm:col-span-2 sm:w-fit
                shadow-sm transition-shadow duration-300
                hover:shadow-md
                disabled:cursor-not-allowed
                disabled:opacity-60"
              >
                <Send
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform
                  duration-300 group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  motion-reduce:transform-none"
                />

                {status === "submitting"
                  ? "Sending..."
                  : form.buttonText}
              </motion.button>

              {/* Form Status */}
              <div aria-live="polite" className="sm:col-span-2">
                {status === "success" && (
                  <p
                    className="rounded-md bg-green-50
                    px-3 py-2 text-sm text-green-700"
                  >
                    Your enquiry has been sent successfully.
                  </p>
                )}

                {status === "error" && (
                  <p
                    className="rounded-md bg-red-50
                    px-3 py-2 text-sm text-red-700"
                  >
                    {errorMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
          <div data-scroll-reveal className="border-t border-[#d5e2f2] lg:col-span-full">
            <iframe
              src={mapEmbedUrl}
              title="Diplomatic office location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-72 w-full border-0 sm:h-96"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
