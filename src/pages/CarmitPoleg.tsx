import { useState, useEffect } from 'react'
import { Plus, Minus, Linkedin } from 'lucide-react'

export default function CarmitPoleg() {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set())

  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": "https://carmitpoleg.com/#person",
          "name": "Carmit Poleg",
          "url": "https://carmitpoleg.com",
          "image": "https://carmitpoleg.com/my face.png",
          "jobTitle": "Executive Leadership Coach",
          "description": "Executive Leadership and Human Identity thought leader specializing in bespoke coaching, keynote speaking, and organizational workshops for global leaders.",
          "email": "carmit.poleg@gmail.com",
          "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "INSEAD"
          },
          "knowsLanguage": ["English", "French", "Spanish", "Italian", "Hebrew"],
          "sameAs": [
            "https://www.linkedin.com/in/carmit1114208655/"
          ]
        },
        {
          "@type": "ProfessionalService",
          "@id": "https://carmitpoleg.com/#service",
          "name": "Carmit Poleg Executive Leadership Coaching",
          "description": "Executive Leadership and Human Identity thought leadership delivered through bespoke coaching, keynote speaking, and organizational workshops.",
          "provider": {
            "@id": "https://carmitpoleg.com/#person"
          },
          "areaServed": "Worldwide",
          "availableLanguage": ["English", "French", "Spanish", "Italian", "Hebrew"],
          "serviceType": ["Executive Coaching", "Leadership Development", "Keynote Speaking", "Organizational Workshops"],
          "url": "https://carmitpoleg.com"
        },
        {
          "@type": "WebSite",
          "@id": "https://carmitpoleg.com/#website",
          "url": "https://carmitpoleg.com",
          "name": "Carmit Poleg – Executive Leadership & Human Identity Coaching",
          "description": "Leadership starts within. Executive coaching and thought leadership for global leaders.",
          "publisher": {
            "@id": "https://carmitpoleg.com/#person"
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [])

  const toggleSection = (section: string) => {
    const newOpenSections = new Set(openSections)
    if (newOpenSections.has(section)) {
      newOpenSections.delete(section)
    } else {
      newOpenSections.add(section)
    }
    setOpenSections(newOpenSections)
  }

  const services = [
    {
      id: 'executive-coaching',
      title: 'Executive Coaching',
      content: 'One-to-one work with senior leaders and executives focused on clarity, authority, decision-making and transition.\n\nThis is not performance coaching.\n\nThis is identity-level leadership work where inner alignment changes external results, on purpose.'
    },
    {
      id: 'human-identity',
      title: 'Human Identity Leadership',
      content: 'A distinct strategic approach integrating leadership identity, brand, perception, belief, and communication.\n\nWhen inner leadership identity is unclear, decisions become costly.\n\nWhen identity is aligned, leadership transcends role, context, and pressure.\n\nThis work supports leaders in navigating change without losing themselves, while elevating personal potential and impact exponentially.'
    },
    {
      id: 'keynotes',
      title: 'Keynotes & Speaking',
      content: 'Keynotes and talks for organizations, leadership teams and conferences.\n\nKey topics include:\n• Prompt Leadership™ — how leaders think and communicate in the age of AI\n• VQ™ (Validation Quotient) — the role of human validation and recognition\n• LEADING ON PURPOSE — the application of neuroscience to intentional decision making\n\nGrounded. Clear. Human.'
    },
    {
      id: 'advisory',
      title: 'Advisory & Strategic Projects',
      content: 'Focused advisory work for leaders, founders and organizations during moments of transition, repositioning or inner realignment.\n\nFrom leadership identity clarification to human-centered strategy and communication.\n\nTailored. Precise. Intentional.'
    }
  ]

  return (
    <div className="bg-[#263026] text-[#fefefe]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:no-underline"
      >
        Skip to main content
      </a>
      <style>{`
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap');

        * {
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3 {
          font-family: 'Cormorant Garamond', serif;
        }

        .section-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-content.open {
          max-height: 1000px;
        }

        .chevron-icon {
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .chevron-icon.open {
          transform: rotate(180deg);
          color: #43394A;
        }

        .service-item {
          position: relative;
          transition: all 0.3s ease;
        }
        .service-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: transparent;
          transition: all 0.4s ease;
        }
        .service-item.open::before {
          background: linear-gradient(180deg, rgba(67, 57, 74, 0.7) 0%, rgba(75, 58, 68, 0.7) 100%);
        }

        .accent-underline {
          position: relative;
          display: inline-block;
        }
        .accent-underline::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #263026 0%, #263031 100%);
          opacity: 0.6;
        }

        .name-gradient {
          font-family: 'Cormorant Garamond', serif;
          background: linear-gradient(135deg, #4B3A44 0%, #43394A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hover-accent {
          transition: color 0.3s ease;
        }
        .hover-accent:hover {
          color: #43394A;
        }

        .gradient-text {
          background: linear-gradient(135deg, #4B3A44 0%, #43394A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* Header */}
      <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 bg-[#263031]/95 backdrop-blur-sm border-b" style={{borderColor: 'rgba(67, 57, 74, 0.3)'}}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-4 md:py-5">
          {/* Mobile Layout */}
          <div className="md:hidden relative">
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-[10px] tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
              >
                CARMIT POLEG
              </button>
              <div className="text-[9px] tracking-[0.2em] font-light opacity-70">
                LEADERSHIP STARTS WITHIN.
              </div>
            </div>
            <a
              href="https://www.linkedin.com/in/carmit1114208655/"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-0 top-0 hover:opacity-50 transition-opacity"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex justify-between items-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[11px] tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
            >
              CARMIT POLEG
            </button>

            <div className="text-[10px] tracking-[0.25em] font-light">
              LEADERSHIP STARTS WITHIN.
            </div>

            <a
              href="https://www.linkedin.com/in/carmit1114208655/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.2em] hover:opacity-50 transition-opacity"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </nav>


      {/* Hero */}
      <section id="main-content" className="relative overflow-hidden bg-white min-h-[85vh] flex items-center">
        <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-0 items-center">
            {/* Left Content */}
            <div className="relative z-10 pt-24 pb-16 md:py-24 px-4 md:pr-16 max-w-[600px] text-center md:text-left mx-auto md:mx-0 bg-white/95 md:bg-transparent">
              {/* Name */}
              <div className="mb-8 md:mb-10 flex flex-col items-center md:items-start">
                <h1
                  className="text-[48px] md:text-[80px] lg:text-[96px] font-normal leading-[1.1] md:leading-[1.05] tracking-tight text-[#263026] mb-4 pt-4"
                  style={{fontFamily: 'Cormorant Garamond, serif'}}
                >
                  CARMIT POLEG
                </h1>
                <div className="w-20 h-[2px] bg-[#263026]/30"></div>
              </div>

              {/* Description */}
              <p className="text-[15px] md:text-[18px] leading-[1.7] md:leading-[1.8] text-[#1a1a1a]/70 mb-8 md:mb-10 max-w-[650px] mx-auto md:mx-0 px-2 md:px-0">
                Executive Leadership and Human Identity thought leadership delivered through bespoke coaching, keynote speaking, and organizational workshops.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
                <a
                  href="mailto:carmit.poleg@gmail.com"
                  className="inline-flex items-center justify-center px-6 py-3 text-[11px] tracking-[0.15em] uppercase bg-[#263026] text-white hover:bg-[#263026]/90 transition-all"
                >
                  Start a private conversation
                </a>
                <a
                  href="https://www.linkedin.com/in/carmit1114208655/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[11px] tracking-[0.15em] uppercase border border-[#263026] text-[#263026] hover:bg-[#263026] hover:text-white transition-all"
                >
                  <Linkedin size={14} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-[500px] md:h-[85vh] flex items-center justify-end -mr-6 md:-mr-12">
              <div
                className="absolute right-0 top-0 bottom-0 w-full md:w-[120%] h-full"
                style={{
                  background: 'linear-gradient(to left, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 40%, rgba(255,255,255,1) 100%)'
                }}
              ></div>
              <img
                src="/my face.png"
                alt="Carmit Poleg - Executive Leadership Coach"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width="800"
                height="1200"
                className="absolute right-0 top-0 h-full w-auto object-cover object-right grayscale"
                style={{
                  maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,0) 100%)',
                  contentVisibility: 'auto'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 md:py-20 px-6 md:px-12" style={{backgroundColor: '#263026'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-3 gap-10 md:gap-16">
            {/* Global Perspective */}
            <div className="text-center">
              <h3 className="text-[28px] md:text-[40px] font-light mb-2 md:mb-3" style={{fontFamily: 'Cormorant Garamond, serif'}}>
                GLOBAL
              </h3>
              <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#fefefe]/50">
                PERSPECTIVE
              </p>
            </div>

            {/* Fortune 500 Expertise */}
            <div className="text-center">
              <h3 className="text-[28px] md:text-[40px] font-light mb-2 md:mb-3" style={{fontFamily: 'Cormorant Garamond, serif', fontVariantNumeric: 'lining-nums'}}>
                FORTUNE 500
              </h3>
              <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#fefefe]/50">
                EXPERTISE
              </p>
            </div>

            {/* INSEAD Education */}
            <div className="text-center">
              <h3 className="text-[28px] md:text-[40px] font-light mb-2 md:mb-3" style={{fontFamily: 'Cormorant Garamond, serif'}}>
                INSEAD
              </h3>
              <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#fefefe]/50">
                EDUCATION
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20 px-6 md:px-12" style={{backgroundColor: '#364536'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>LEADING BEGINS HERE</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className={`service-item ${openSections.has('leading-begins') ? 'open' : ''}`} style={{border: 'none'}}>
              <button
                onClick={() => toggleSection('leading-begins')}
                className="w-full py-6 pl-6 pr-6 grid grid-cols-[1fr,20px] gap-4 items-center hover:opacity-70 transition-opacity"
                style={{border: 'none', outline: 'none'}}
              >
                <span className="text-[18px] md:text-[20px] font-light text-left">
                  Welcome
                </span>
                {openSections.has('leading-begins') ? (
                  <Minus
                    size={20}
                    className="transition-transform duration-300"
                  />
                ) : (
                  <Plus
                    size={20}
                    className="transition-transform duration-300"
                  />
                )}
              </button>

              <div className={`section-content ${openSections.has('leading-begins') ? 'open' : ''}`}>
                <div className="pb-8 pl-6 pr-8">
                  <div className="space-y-6 text-[15px] md:text-[16px] leading-[1.8] text-[#fefefe]/75">
                    <p>When you see yourself leading, your life, your career, your business, your teams, ...does it look always the same, or have you considered upgrading your software to lead, think and feel better ON PURPOSE?</p>

                    <p>Nice to meet you. My name is Carmit and I work with global senior leaders to upgrade their leadership at critical inflection points where ambition, blind spots, and communication converge.</p>

                    <p>Beyond one-on-one and group coaching, I partner with organizations to co-create keynote engagements and thought-leadership workshops, drawing on best-in-class business, neuroscience, and psychodynamic methodologies. Together, we reshape how leaders think, act, and communicate, ON PURPOSE.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Column Text Section */}
      <section className="py-16 px-6 md:px-12" style={{backgroundColor: '#3D3E48'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>LEADING ON PURPOSE</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className={`service-item border-b ${openSections.has('regain-perspective') ? 'open' : ''}`} style={{borderColor: 'rgba(75, 58, 68, 0.3)'}}>
              <button
                onClick={() => toggleSection('regain-perspective')}
                className="w-full py-6 pl-6 pr-6 grid grid-cols-[1fr,20px] gap-4 items-center hover:opacity-70 transition-opacity"
              >
                <span className="text-[18px] md:text-[20px] font-light text-left">
                  See the Difference
                </span>
                {openSections.has('regain-perspective') ? (
                  <Minus
                    size={20}
                    className="transition-transform duration-300"
                  />
                ) : (
                  <Plus
                    size={20}
                    className="transition-transform duration-300"
                  />
                )}
              </button>

              <div className={`section-content ${openSections.has('regain-perspective') ? 'open' : ''}`}>
                <div className="pb-8 pl-6 pr-8">
                  <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                    {/* Left Column */}
                    <div className="space-y-6 text-[15px] md:text-[16px] leading-[1.8] text-[#fefefe]/75">
                      <p>Leadership today is rarely a matter of lacking skill or intelligence. More often, it is about navigating sustained complexity.</p>

                      <p>In an environment shaped by global uncertainty, constant pressure, and accelerating technological and AI-driven change, the human response is often to speed up. Action replaces reflection. Reaction replaces choice. Acceleration becomes the default rather than a deliberate leadership strategy.</p>

                      <p>Most leaders recognise this dynamic in their organisations. Fewer recognise it in themselves.</p>

                      <p>The difference between merely enduring change and leading through it lies in a specific capability: the ability to pause, read what is happening in the present moment, and regain perspective. This allows leaders to move with change rather than resist it or fall behind.</p>

                      <p>My work is grounded in a simple conviction: leadership starts within.</p>

                      <p>I work with leaders operating in complex, high-responsibility environments, where decisions are made under pressure and uncertainty. The approach is not based on advice or predefined answers, but on creating the conditions in which complexity becomes intelligible.</p>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6 text-[15px] md:text-[16px] leading-[1.8] text-[#fefefe]/75">
                      <p>Through a combination of deep human presence and disciplined thinking, blind spots surface, patterns become visible, and perspective widens. Clarity follows, shaped from within the leader's own authority.</p>

                      <p>The environment I create is confidential, precise, and demanding in the right measure. It allows leaders to step out of habitual reaction, slow down without losing momentum, and reflect with rigor.</p>

                      <p>Clients often describe the work as sharp, effective, and unexpectedly insightful. Decisions begin to shift from urgency to intention, from pressure to coherence, from habit to conscious choice.</p>

                      <p>From a clear view of the broader system, I also challenge leaders constructively towards their objectives, aligning inner authority and values with the realities they face, without losing authenticity or grounding in how they choose to lead.</p>

                      <p>The outcome is not abstraction, but direction. Sharper awareness. Practical tools. A strengthened internal operating system that supports sound judgement and purposeful action.</p>

                      <p>If you value leadership that combines rigor with humanity, this is where the work takes place.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Expandable Sections */}
      <section className="py-16 px-6 md:px-12" style={{backgroundColor: '#363645'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>SERVICES</p>
            </div>
          </div>

          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className={`service-item border-b last:border-b-0 ${openSections.has(service.id) ? 'open' : ''}`} style={{borderColor: 'rgba(75, 58, 68, 0.3)'}}>
                <button
                  onClick={() => toggleSection(service.id)}
                  className="w-full py-6 pl-6 pr-6 grid grid-cols-[1fr,20px] gap-4 items-center hover:opacity-70 transition-opacity"
                >
                  <span className="text-[18px] md:text-[20px] font-light text-left">
                    {service.title}
                  </span>
                  {openSections.has(service.id) ? (
                    <Minus
                      size={20}
                      className="transition-transform duration-300"
                    />
                  ) : (
                    <Plus
                      size={20}
                      className="transition-transform duration-300"
                    />
                  )}
                </button>

                <div className={`section-content ${openSections.has(service.id) ? 'open' : ''}`}>
                  <div className="pb-8 pl-6 pr-8 max-w-[700px]">
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70 whitespace-pre-line">
                      {service.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-6 md:px-12" style={{backgroundColor: '#38313F'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>ABOUT</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="service-item border-b" style={{borderTop: '1px solid rgba(56, 49, 63, 0.3)', borderColor: 'rgba(56, 49, 63, 0.3)'}}>
              <button
                onClick={() => toggleSection('who-am-i')}
                className="w-full py-6 pl-6 pr-6 grid grid-cols-[1fr,20px] gap-4 items-center hover:opacity-70 transition-opacity"
              >
                <span className="text-[18px] md:text-[20px] font-light text-left">
                  Who Am I
                </span>
                {openSections.has('who-am-i') ? (
                  <Minus
                    size={20}
                    className="transition-transform duration-300"
                  />
                ) : (
                  <Plus
                    size={20}
                    className="transition-transform duration-300"
                  />
                )}
              </button>

              <div className={`section-content ${openSections.has('who-am-i') ? 'open' : ''}`}>
                <div className="pb-8 pl-6 pr-8 max-w-[700px] space-y-6">
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">
                    With more than twenty years of global experience in brand identity, strategic marketing, and communication across technology and FMCG, spanning five continents, my work sits at the intersection of business complexity, culture, and leadership.
                  </p>
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">
                    Having lived and worked across cultures and systems, I am familiar with leading through ambiguity, carrying responsibility in complex environments, and navigating external change before the inner shift is complete. I work fluently across organisational and cultural contexts, and speak 5 languages.
                  </p>
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">
                    My work integrates best-in-class methodologies from business, academia, coaching, mindset, and holistic leadership, with a clear focus on translating human insight into practical, grounded leadership experiences.
                  </p>
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">
                    This is identity-level work.<br />
                    It is precise, focused, and deeply human, connecting identity, clarity, and authority from the inside out.
                  </p>
                  <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70 pt-4">
                    As I often say,<br />
                    leadership starts within.<br />
                    And humanity needs more humanity.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 px-6 md:px-12" style={{backgroundColor: '#2C2630'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>CREDENTIALS</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="service-item border-b" style={{borderTop: '1px solid rgba(75, 58, 68, 0.3)', borderColor: 'rgba(75, 58, 68, 0.3)'}}>
              <button
                onClick={() => toggleSection('credentials')}
                className="w-full py-6 pl-6 pr-6 grid grid-cols-[1fr,20px] gap-4 items-center hover:opacity-70 transition-opacity"
              >
                <span className="text-[18px] md:text-[20px] font-light text-left">
                  Executive Profile
                </span>
                {openSections.has('credentials') ? (
                  <Minus
                    size={20}
                    className="transition-transform duration-300"
                  />
                ) : (
                  <Plus
                    size={20}
                    className="transition-transform duration-300"
                  />
                )}
              </button>

              <div className={`section-content ${openSections.has('credentials') ? 'open' : ''}`}>
                <div className="pb-8 pl-6 pr-8 max-w-[700px] space-y-12">
                  <div>
                    <h3 className="text-[13px] tracking-[0.2em] uppercase mb-4 text-[#fefefe]/90">Languages</h3>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">English • French • Spanish • Italian • Hebrew</p>
                  </div>

                  <div>
                    <h3 className="text-[13px] tracking-[0.2em] uppercase mb-4 text-[#fefefe]/90">Coaching & Certifications</h3>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• INSEAD Executive Coaching Programme, Alumna (Jan 2026)</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Advanced NLP Master Practitioner</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Charisma Enhancement Trainer</p>
                  </div>

                  <div>
                    <h3 className="text-[13px] tracking-[0.2em] uppercase mb-4 text-[#fefefe]/90">Professional Background</h3>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• 20+ years of strategic global expertise in Technology and FMCG brands</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Experience across B2B • B2C • B2B2C • D2C</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Working with worldwide corporates, startups, entrepreneurs and family-owned businesses</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Leading across diverse business models, complex international organizational hierarchies, and cross-regional teams</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Active across five continents and 50+ countries</p>
                  </div>

                  <div>
                    <h3 className="text-[13px] tracking-[0.2em] uppercase mb-4 text-[#fefefe]/90">Leadership Experience</h3>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">• Leading with HQ senior leaders and leadership teams in global organisations including</p>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70 ml-4">Procter & Gamble • Nestlé • HP • Heineken • adidas</p>
                  </div>

                  <div>
                    <h3 className="text-[13px] tracking-[0.2em] uppercase mb-4 text-[#fefefe]/90">Global Exposure</h3>
                    <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#fefefe]/70">Lived and worked in Paris • London • New York • Singapore • Tel Aviv • Milan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 md:px-12" style={{backgroundColor: '#263026'}}>
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[900px]">
            <div className="space-y-8 text-[20px] md:text-[28px] leading-[1.5] md:leading-[1.6] text-[#fefefe]/90 font-light mb-12 md:mb-16" style={{fontFamily: 'Cormorant Garamond, serif'}}>
              <p>CONTACT</p>
            </div>
          </div>

          <div className="space-y-4 text-[15px] md:text-[16px] leading-[1.8]">
            <h2 className="text-[32px] md:text-[40px] font-light leading-[1.2] mb-4" style={{fontFamily: 'Cormorant Garamond, serif', color: '#fefefe'}}>
              CARMIT POLEG
            </h2>
            <p className="text-[#fefefe]/70">Executive Leadership & Human Identity</p>
            <p className="text-[#fefefe]/60">Milan · Global</p>

            <div className="pt-6 space-y-3">
              <div>
                <span className="text-[11px] tracking-[0.2em] uppercase block mb-2 text-white/50">Email</span>
                <a
                  href="mailto:carmit.poleg@gmail.com"
                  className="text-[15px] hover-accent"
                >
                  carmit.poleg@gmail.com
                </a>
              </div>

              <div>
                <span className="text-[11px] tracking-[0.2em] uppercase block mb-2 text-white/50">LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/carmit1114208655/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] hover-accent inline-flex items-center gap-2"
                >
                  <Linkedin size={16} />
                  Connect
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12" style={{backgroundColor: '#ffffff'}}>
        <p className="text-[9px] tracking-[0.3em] uppercase text-center" style={{color: '#4B5651'}}>
          Carmit Poleg · 2025
        </p>
      </footer>
    </div>
  )
}
