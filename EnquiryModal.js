import { useEffect, useState } from "react";
import {
  X,
  Check,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";

const WHATSAPP_NUMBER = "919XXXXXXXXX";

const initialForm = {
  purpose: "Buy",
  propertyType: "Any property",
  location: "",
  budget: "Any budget",
  bedrooms: "Any bedrooms",
  name: "",
  phone: "",
  email: "",
  message: "",
};

function SelectField({
  label,
  value,
  options,
  onChange,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex w-full items-center justify-between
          rounded-2xl border border-slate-200
          bg-slate-50 px-4 py-3.5
          text-left text-sm font-semibold
          text-slate-900
          transition
          hover:border-slate-300
        "
      >
        {value}

        <ChevronDown
          size={16}
          className={`text-slate-400 transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[200]"
            aria-label="Close dropdown"
          />

          <div
            className="
              absolute left-0 right-0 top-[calc(100%+7px)]
              z-[210]
              rounded-2xl
              border border-slate-200
              bg-white
              p-2
              shadow-2xl
            "
          >
            {options.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className="
                  flex w-full items-center justify-between
                  rounded-xl px-4 py-3
                  text-left text-sm
                  text-slate-700
                  hover:bg-slate-50
                "
              >
                {option}

                {value === option && (
                  <Check size={15} />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function EnquiryModal({
  open,
  onClose,
}) {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const submitEnquiry = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.email.trim()
    ) {
      return;
    }

    setSending(true);

    /*
      Demo website behaviour.

      If you later connect an API/database,
      put your fetch() request here.
    */

    await new Promise((resolve) =>
      setTimeout(resolve, 1200)
    );

    setSending(false);
    setSuccess(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Mac Estate,

I would like to enquire about a property.

I'm interested in: ${form.purpose}
Property type: ${form.propertyType}
Location: ${form.location || "Not specified"}
Budget: ${form.budget}
Bedrooms: ${form.bedrooms}

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

Message:
${form.message || "No additional message"}`
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-[150] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-5">

      {/* CLICK OUTSIDE */}
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        aria-label="Close enquiry"
      />

      <div
        className="
          relative z-[160]
          flex
          max-h-[94vh]
          w-full
          max-w-5xl
          flex-col
          overflow-hidden
          rounded-t-[30px]
          bg-white
          shadow-2xl
          sm:max-h-[90vh]
          sm:rounded-[30px]
        "
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7 sm:py-5">

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Mac Estate
            </div>

            <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
              Start an enquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full
              bg-slate-100
              text-slate-600
              transition
              hover:bg-slate-200
            "
            aria-label="Close"
          >
            <X size={18} />
          </button>

        </div>

        {/* =================================================
            SUCCESS STATE
        ================================================= */}

        {success ? (
          <div className="flex min-h-[520px] flex-1 items-center justify-center px-6 py-14">

            <div className="w-full max-w-md text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check size={25} strokeWidth={2.5} />
                </div>
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Enquiry received
              </p>

              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
              </h3>

              <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-slate-500">
                Your enquiry has been successfully sent.
                Our property team will review your requirements
                and get back to you soon.
              </p>

              <div className="mt-8 flex flex-col gap-3">

                <button
                  type="button"
                  onClick={onClose}
                  className="
                    flex items-center justify-center gap-2
                    rounded-full
                    bg-slate-950
                    px-6 py-4
                    text-sm font-semibold
                    text-white
                    transition
                    hover:bg-slate-800
                  "
                >
                  Continue browsing
                  <ArrowRight size={17} />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center justify-center gap-2
                    rounded-full
                    border border-slate-200
                    px-6 py-4
                    text-sm font-semibold
                    text-slate-900
                    transition
                    hover:bg-slate-50
                  "
                >
                  <MessageCircle size={17} />
                  WhatsApp our team
                </a>

              </div>

              <p className="mt-7 text-[11px] text-slate-400">
                Your details are used only to respond to your enquiry.
              </p>

            </div>

          </div>
        ) : (

          /* =================================================
             FORM
          ================================================= */

          <form
            onSubmit={submitEnquiry}
            className="flex min-h-0 flex-1 flex-col"
          >

            <div className="min-h-0 flex-1 overflow-y-auto">

              <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr] lg:p-8">

                {/* LEFT */}
                <div>

                  <div className="rounded-[24px] bg-slate-950 p-6 text-white sm:p-7">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                      <MessageCircle size={19} />
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                      Tell us what you're looking for.
                    </h3>

                    <p className="mt-4 text-sm leading-6 text-white/55">
                      Share a few details and our team can
                      understand your requirements before getting
                      in touch.
                    </p>

                    <div className="mt-8 space-y-4">

                      {[
                        "Personalised property recommendations",
                        "Guidance from our property team",
                        "Quick response to your enquiry",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-3"
                        >
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-slate-950">
                            <Check size={12} />
                          </div>

                          <span className="text-sm text-white/70">
                            {item}
                          </span>
                        </div>
                      ))}

                    </div>

                  </div>

                </div>

                {/* RIGHT FORM */}
                <div>

                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                      Property requirements
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      What can we help you find?
                    </h3>
                  </div>

                  {/* PURPOSE */}

                  <div className="mb-6">

                    <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      I'm interested in
                    </label>

                    <div className="grid grid-cols-3 gap-2">

                      {[
                        "Buy",
                        "Rent",
                        "Commercial",
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() =>
                            updateField("purpose", item)
                          }
                          className={`
                            rounded-2xl
                            border
                            px-3 py-3.5
                            text-sm font-semibold
                            transition
                            ${
                              form.purpose === item
                                ? "border-slate-950 bg-slate-950 text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }
                          `}
                        >
                          {item}
                        </button>
                      ))}

                    </div>

                  </div>

                  {/* PROPERTY DETAILS */}

                  <div className="grid gap-4 sm:grid-cols-2">

                    <SelectField
                      label="Property type"
                      value={form.propertyType}
                      onChange={(value) =>
                        updateField("propertyType", value)
                      }
                      options={[
                        "Any property",
                        "House",
                        "Apartment",
                        "Penthouse",
                        "Townhouse",
                        "Commercial",
                      ]}
                    />

                    <SelectField
                      label="Bedrooms"
                      value={form.bedrooms}
                      onChange={(value) =>
                        updateField("bedrooms", value)
                      }
                      options={[
                        "Any bedrooms",
                        "1 bedroom",
                        "2 bedrooms",
                        "3 bedrooms",
                        "4 bedrooms",
                        "5+ bedrooms",
                      ]}
                    />

                    <SelectField
                      label="Budget"
                      value={form.budget}
                      onChange={(value) =>
                        updateField("budget", value)
                      }
                      options={
                        form.purpose === "Buy"
                          ? [
                              "Any budget",
                              "Under £500k",
                              "£500k – £1m",
                              "£1m – £2m",
                              "£2m+",
                            ]
                          : [
                              "Any budget",
                              "Under £2,500 pcm",
                              "£2,500 – £4,000 pcm",
                              "£4,000 – £7,000 pcm",
                              "£7,000+ pcm",
                            ]
                      }
                    />

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Preferred location
                      </label>

                      <input
                        type="text"
                        value={form.location}
                        onChange={(e) =>
                          updateField(
                            "location",
                            e.target.value
                          )
                        }
                        placeholder="e.g. Chelsea, Richmond"
                        className="
                          w-full rounded-2xl
                          border border-slate-200
                          bg-slate-50
                          px-4 py-3.5
                          text-sm font-semibold
                          outline-none
                          transition
                          placeholder:text-slate-400
                          focus:border-slate-400
                        "
                      />
                    </div>

                  </div>

                  {/* CONTACT */}

                  <div className="mt-8 mb-6">

                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                      Your details
                    </p>

                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Full name *
                      </label>

                      <input
                        required
                        value={form.name}
                        onChange={(e) =>
                          updateField(
                            "name",
                            e.target.value
                          )
                        }
                        placeholder="Your full name"
                        className="
                          w-full rounded-2xl
                          border border-slate-200
                          bg-slate-50
                          px-4 py-3.5
                          text-sm
                          outline-none
                          focus:border-slate-400
                        "
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Phone *
                      </label>

                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          updateField(
                            "phone",
                            e.target.value
                          )
                        }
                        placeholder="+44 ..."
                        className="
                          w-full rounded-2xl
                          border border-slate-200
                          bg-slate-50
                          px-4 py-3.5
                          text-sm
                          outline-none
                          focus:border-slate-400
                        "
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Email *
                      </label>

                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          updateField(
                            "email",
                            e.target.value
                          )
                        }
                        placeholder="you@example.com"
                        className="
                          w-full rounded-2xl
                          border border-slate-200
                          bg-slate-50
                          px-4 py-3.5
                          text-sm
                          outline-none
                          focus:border-slate-400
                        "
                      />
                    </div>

                    <div className="sm:col-span-2">

                      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Additional requirements
                      </label>

                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          updateField(
                            "message",
                            e.target.value
                          )
                        }
                        placeholder="Tell us anything else that would help us understand what you're looking for..."
                        className="
                          w-full resize-none
                          rounded-2xl
                          border border-slate-200
                          bg-slate-50
                          px-4 py-3.5
                          text-sm leading-6
                          outline-none
                          placeholder:text-slate-400
                          focus:border-slate-400
                        "
                      />

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* =================================================
                FOOTER
            ================================================= */}

            <div
              className="
                flex
                flex-col
                gap-4
                border-t border-slate-100
                bg-white
                px-5 py-4
                sm:flex-row
                sm:items-center
                sm:justify-between
                sm:px-7
              "
            >

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={15} />
                Your information is kept private.
              </div>

              <button
                type="submit"
                disabled={sending}
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-slate-950
                  px-7 py-4
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-slate-800
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >

                {sending ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Sending enquiry...
                  </>
                ) : (
                  <>
                    Send enquiry
                    <ArrowRight size={17} />
                  </>
                )}

              </button>

            </div>

          </form>
        )}

      </div>
    </div>
  );
}