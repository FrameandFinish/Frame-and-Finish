import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  FLOOR_OPTIONS,
  LOCATION_OPTIONS,
  SERVICE_NEED_OPTIONS,
  ServiceNeed,
  TIMELINE_OPTIONS,
} from '../data/studioData';

type AreaUnit = 'Sq. Ft.' | 'Gaj';

export function ProjectEstimator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<ServiceNeed[]>([
    'Turnkey House Construction',
  ]);
  const [location, setLocation] = useState<string>('Haridwar');
  const [customLocation, setCustomLocation] = useState<string>('');
  const [areaInput, setAreaInput] = useState<string>('1500');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('Sq. Ft.');
  const [floors, setFloors] = useState<(typeof FLOOR_OPTIONS)[number]>('G+1');

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('Within 1–3 Months');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const toggleService = (service: ServiceNeed) => {
    setErrorMsg('');
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const resolvedLocation =
    location === 'Other' ? customLocation.trim() || 'Other (Uttarakhand / NCR)' : location;

  const normalizedArea = Math.max(100, Math.min(25000, Number(areaInput) || 0));

  const handleNextStep = () => {
    setErrorMsg('');
    if (step === 1) {
      if (selectedServices.length === 0) {
        setErrorMsg('Please select at least one service to continue.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const numericArea = Number(areaInput);
      if (!numericArea || numericArea < 100) {
        setErrorMsg('Please enter a valid plot or built-up area (minimum 100).');
        return;
      }
      if (location === 'Other' && !customLocation.trim()) {
        setErrorMsg('Please specify your city or locality.');
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setSubmitted(true);
  };

  const whatsappInquiryUrl = useMemo(() => {
    const lines = [
      'Hello Frame & Finish (Tanu Jain / Vinit Jain),',
      '',
      'I submitted a project inquiry on your website:',
      `• Name: ${fullName.trim()}`,
      `• Phone/WhatsApp: ${phone.trim()}`,
      `• Services Needed: ${selectedServices.join(', ')}`,
      `• Location: ${resolvedLocation}`,
      `• Plot / Area: ${normalizedArea} ${areaUnit} (${floors})`,
      `• Target Start Timeline: ${timeline}`,
    ];

    if (notes.trim()) {
      lines.push(`• Plot / Project Notes: ${notes.trim()}`);
    }

    lines.push('', 'Please share the next available slot for a site visit / consultation.');

    return `https://wa.me/919812291504?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [areaUnit, floors, fullName, normalizedArea, notes, phone, resolvedLocation, selectedServices, timeline]);

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setErrorMsg('');
  };

  return (
    <section id="inquiry" className="py-16 md:py-24 bg-[#F7F6F2]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#977842] uppercase mb-3">
            Project Inquiry &amp; Site Visit
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1E2022] text-balance">
            Share Your Plot Details &amp; Book a Studio Consultation
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#4A4D50] mt-3">
            Submit your project requirements below and send your brief directly to Tanu &amp; Vinit
            Jain via WhatsApp for a free site visit and tailored proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Multi-Step Inquiry Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#E3DFD7] p-6 sm:p-8">
            {!submitted ? (
              <div>
                {/* Step Indicator */}
                <div className="flex items-center justify-between gap-2 pb-6 mb-7 border-b border-[#EFECE6]">
                  {[
                    { num: 1, label: '01. Scope' },
                    { num: 2, label: '02. Plot Details' },
                    { num: 3, label: '03. Contact' },
                  ].map((item) => {
                    const isCurrent = step === item.num;
                    const isCompleted = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          if (item.num < step) {
                            setErrorMsg('');
                            setStep(item.num as 1 | 2 | 3);
                          }
                        }}
                        disabled={item.num > step}
                        className={`flex-1 py-2 px-3 text-left text-[13px] font-semibold border transition-colors whitespace-nowrap ${
                          isCurrent
                            ? 'bg-[#1E2022] text-[#F7F6F2] border-[#1E2022]'
                            : isCompleted
                            ? 'bg-[#F7F6F2] text-[#1E2022] border-[#B5945B] cursor-pointer'
                            : 'bg-white text-[#8C8F94] border-[#EFECE6] cursor-default'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Step 1: What do you need? */}
                {step === 1 && (
                  <div>
                    <h3 className="font-serif text-[25px] font-semibold text-[#1E2022] mb-1.5">
                      What do you need?
                    </h3>
                    <p className="text-[14px] text-[#5C5F62] mb-5">
                      Select one or more services for your residential project.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {SERVICE_NEED_OPTIONS.map((option) => {
                        const checked = selectedServices.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleService(option)}
                            aria-pressed={checked}
                            className={`flex items-center justify-between gap-3 p-4 border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B] ${
                              checked
                                ? 'bg-[#F7F6F2] border-[#1E2022] text-[#1E2022]'
                                : 'bg-white border-[#E3DFD7] text-[#4A4D50] hover:border-[#B5945B]'
                            }`}
                          >
                            <span className="text-[14px] font-semibold leading-snug">
                              {option}
                            </span>
                            <span
                              className={`w-5 h-5 flex items-center justify-center border shrink-0 ${
                                checked
                                  ? 'bg-[#1E2022] border-[#1E2022] text-white'
                                  : 'border-[#C9C4B8] bg-white'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Plot / Property Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-serif text-[25px] font-semibold text-[#1E2022] mb-1.5">
                        Plot &amp; Property Details
                      </h3>
                      <p className="text-[14px] text-[#5C5F62]">
                        Tell us where your plot is located and the planned structure height.
                      </p>
                    </div>

                    {/* Location */}
                    <div>
                      <label
                        htmlFor="inquiry-location"
                        className="block text-[13px] font-semibold text-[#1E2022] mb-2"
                      >
                        Project Location
                      </label>
                      <select
                        id="inquiry-location"
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          setErrorMsg('');
                        }}
                        className="w-full px-4 py-3 bg-[#F7F6F2] border border-[#D4CFC4] text-[14.5px] text-[#1E2022] focus:outline-none focus:border-[#1E2022]"
                      >
                        {LOCATION_OPTIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>

                      {location === 'Other' && (
                        <input
                          type="text"
                          value={customLocation}
                          onChange={(e) => {
                            setCustomLocation(e.target.value);
                            setErrorMsg('');
                          }}
                          placeholder="Enter city or locality (e.g., Jwalapur, Saharanpur)"
                          className="mt-3 w-full px-4 py-3 bg-white border border-[#D4CFC4] text-[14.5px] text-[#1E2022] focus:outline-none focus:border-[#1E2022]"
                        />
                      )}
                    </div>

                    {/* Area + Unit */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label
                          htmlFor="inquiry-area"
                          className="text-[13px] font-semibold text-[#1E2022]"
                        >
                          Approximate Plot / Floor Area
                        </label>
                        <div className="inline-flex border border-[#D4CFC4] bg-[#F7F6F2] p-0.5">
                          {(['Sq. Ft.', 'Gaj'] as AreaUnit[]).map((unit) => (
                            <button
                              key={unit}
                              type="button"
                              onClick={() => setAreaUnit(unit)}
                              className={`px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                                areaUnit === unit
                                  ? 'bg-[#1E2022] text-white'
                                  : 'text-[#5C5F62] hover:text-[#1E2022]'
                              }`}
                            >
                              {unit}
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        id="inquiry-area"
                        type="number"
                        min={100}
                        max={25000}
                        value={areaInput}
                        onChange={(e) => {
                          setAreaInput(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder={areaUnit === 'Sq. Ft.' ? 'e.g. 1500' : 'e.g. 165'}
                        className="w-full px-4 py-3 bg-[#F7F6F2] border border-[#D4CFC4] text-[15px] text-[#1E2022] tabular-nums focus:outline-none focus:border-[#1E2022]"
                      />
                    </div>

                    {/* Floors */}
                    <div>
                      <span className="block text-[13px] font-semibold text-[#1E2022] mb-2">
                        Planned Floors
                      </span>
                      <div className="grid grid-cols-4 gap-2.5">
                        {FLOOR_OPTIONS.map((floorOption) => {
                          const active = floors === floorOption;
                          return (
                            <button
                              key={floorOption}
                              type="button"
                              onClick={() => setFloors(floorOption)}
                              className={`py-2.5 px-3 border text-[13.5px] font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#1E2022] text-[#F7F6F2] border-[#1E2022]'
                                  : 'bg-[#F7F6F2] text-[#4A4D50] border-[#D4CFC4] hover:border-[#B5945B]'
                              }`}
                            >
                              {floorOption}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Details */}
                {step === 3 && (
                  <form id="project-inquiry-form" onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="font-serif text-[25px] font-semibold text-[#1E2022] mb-1.5">
                        Your Contact Details
                      </h3>
                      <p className="text-[14px] text-[#5C5F62]">
                        Receive a direct consultation from Tanu Jain &amp; Vinit Jain.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-[13px] font-semibold text-[#1E2022] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder="e.g. Rajeshwar Sharma"
                        className="w-full px-4 py-3 bg-[#F7F6F2] border border-[#D4CFC4] text-[15px] text-[#1E2022] focus:outline-none focus:border-[#1E2022]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-[13px] font-semibold text-[#1E2022] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder="e.g. +91 98122 XXXXX"
                        className="w-full px-4 py-3 bg-[#F7F6F2] border border-[#D4CFC4] text-[15px] text-[#1E2022] tabular-nums focus:outline-none focus:border-[#1E2022]"
                      />
                    </div>

                    <div>
                      <span className="block text-[13px] font-semibold text-[#1E2022] mb-2">
                        Target Start Timeline
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {TIMELINE_OPTIONS.map((t) => {
                          const active = timeline === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTimeline(t)}
                              className={`py-2.5 px-3 border text-[13px] font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#1E2022] text-[#F7F6F2] border-[#1E2022]'
                                  : 'bg-[#F7F6F2] text-[#4A4D50] border-[#D4CFC4] hover:border-[#B5945B]'
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-notes"
                        className="block text-[13px] font-semibold text-[#1E2022] mb-1.5"
                      >
                        Plot Facing or Requirements (Optional)
                      </label>
                      <textarea
                        id="lead-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. East-facing 30×50 plot, Vastu layout with terrace pergola & mumty"
                        className="w-full px-4 py-2.5 bg-[#F7F6F2] border border-[#D4CFC4] text-[14.5px] text-[#1E2022] focus:outline-none focus:border-[#1E2022]"
                      />
                    </div>
                  </form>
                )}

                {/* Validation Message */}
                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-4 text-[13.5px] font-medium text-[#9F2D20] bg-[#FDF2F0] border border-[#EBC7C2] px-4 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                {/* Step Navigation Controls */}
                <div className="flex items-center justify-between gap-4 pt-6 mt-7 border-t border-[#EFECE6]">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep((prev) => (prev - 1) as 1 | 2);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D4CFC4] bg-white text-[#1E2022] text-[13.5px] font-semibold hover:border-[#1E2022] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-[12.5px] text-[#5C5F62]">
                      Step 1 of 3 · Free Site Consultation
                    </span>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E2022] text-[#F7F6F2] text-[13.5px] font-semibold hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="project-inquiry-form"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E2022] text-[#F7F6F2] text-[13.5px] font-semibold hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors cursor-pointer"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Confirmation Summary + Direct WhatsApp Trigger */
              <div className="space-y-6">
                <div className="flex items-start gap-3 pb-5 border-b border-[#EFECE6]">
                  <CheckCircle2 className="w-6 h-6 text-[#977842] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-[26px] font-semibold text-[#1E2022] leading-tight">
                      Project Inquiry Ready to Send
                    </h3>
                    <p className="text-[14px] text-[#4A4D50] mt-1">
                      Review your specifications below and send directly to our principal desk on
                      WhatsApp to schedule your free site visit.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F6F2] border border-[#E3DFD7] p-5 text-[13.5px]">
                  <div>
                    <dt className="text-[#5C5F62]">Client</dt>
                    <dd className="font-semibold text-[#1E2022] mt-0.5">
                      {fullName} ({phone})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5F62]">Location &amp; Timeline</dt>
                    <dd className="font-semibold text-[#1E2022] mt-0.5">
                      {resolvedLocation} · {timeline}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5F62]">Plot Size &amp; Floors</dt>
                    <dd className="font-semibold text-[#1E2022] mt-0.5 tabular-nums">
                      {normalizedArea} {areaUnit} · {floors}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5F62]">Selected Services</dt>
                    <dd className="font-semibold text-[#1E2022] mt-0.5">
                      {selectedServices.join(' · ')}
                    </dd>
                  </div>
                  {notes.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#5C5F62]">Plot / Project Notes</dt>
                      <dd className="font-medium text-[#1E2022] mt-0.5">{notes.trim()}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1E2022] text-[#F7F6F2] text-[14px] font-semibold hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send Inquiry Directly via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-[#D4CFC4] bg-white text-[#1E2022] text-[13.5px] font-semibold hover:border-[#1E2022] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Studio Presentation & Direct Consultation Card */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E3DFD7] overflow-hidden">
              <div className="aspect-[16/9] bg-[#1E2022] overflow-hidden">
                <img
                  src="/assets/aistudio/81faffbb-3e6a-4a0b-ba87-fda1840f7c54_e6f40773.jpg"
                  alt="Frame & Finish Design & Construction Studio wall with architectural scale model and direct contacts for Tanu Jain and Vinit Jain"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#977842] mb-1">
                    Direct Principal Desk
                  </p>
                  <h3 className="font-serif text-[24px] font-semibold text-[#1E2022] leading-snug">
                    What Happens After You Submit
                  </h3>
                </div>

                <ul className="space-y-2.5 text-[13.5px] leading-[1.55] text-[#4A4D50] border-t border-[#EFECE6] pt-4">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#977842] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Free on-site plot visit in Haridwar, Panchayanpur, Roorkee, Rishikesh, or
                      Dehradun.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#977842] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Preliminary Vastu orientation check and practical space planning review.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#977842] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Transparent, itemized BOQ tailored to your plot dimensions and finish
                      preferences.
                    </span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-[#EFECE6] text-[13px] text-[#5C5F62]">
                  Prefer speaking directly? Call{' '}
                  <a
                    href="tel:+919812291504"
                    className="font-semibold text-[#1E2022] hover:text-[#977842] tabular-nums"
                  >
                    +91 98122 91504 (Tanu Jain)
                  </a>{' '}
                  or{' '}
                  <a
                    href="tel:+917814086802"
                    className="font-semibold text-[#1E2022] hover:text-[#977842] tabular-nums"
                  >
                    +91 78140 86802 (Vinit Jain)
                  </a>
                  .
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
