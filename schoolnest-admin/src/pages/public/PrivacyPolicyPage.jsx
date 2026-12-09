import React from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import PublicLayout from '../../components/public/PublicLayout'
import { COLORS } from '../../theme'

const SECTIONS = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'scope-and-roles', title: 'Scope and roles' },
  { id: 'information-we-collect', title: 'Information we collect' },
  { id: 'how-we-use-information', title: 'How we use information' },
  { id: 'schools-and-legal-bases', title: 'Schools and legal bases' },
  { id: 'sharing', title: 'When we share information' },
  { id: 'third-party-services', title: 'Third-party services' },
  { id: 'retention', title: 'How long we keep data' },
  { id: 'security', title: 'How we protect data' },
  { id: 'children', title: 'Children and student data' },
  { id: 'your-rights', title: 'Your rights' },
  { id: 'cookies', title: 'Cookies and local storage' },
  { id: 'international-transfers', title: 'International transfers' },
  { id: 'incidents', title: 'Security incidents' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' },
]

function PolicyLink({ href, children }) {
  return (
    <a
      href={href}
      className="font-medium underline decoration-1 underline-offset-2 transition-opacity hover:opacity-70"
      style={{ color: COLORS.navyAccent }}
    >
      {children}
    </a>
  )
}

function Section({ id, number, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-start gap-3">
        <span className="text-xs font-semibold mt-1.5 tabular-nums" style={{ color: COLORS.navyAccent }}>
          {String(number).padStart(2, '0')}
        </span>
        <h2 className="text-xl font-semibold tracking-tight" style={{ color: COLORS.navyDeep }}>
          {title}
        </h2>
      </div>
      <div className="mt-3 space-y-3 text-sm leading-7 pl-0 sm:pl-8" style={{ color: COLORS.textSecondary }}>
        {children}
      </div>
    </section>
  )
}

function List({ items }) {
  return (
    <ul className="list-disc pl-5 space-y-1.5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export default function PrivacyPolicyPage({ onNavigate, authenticated = false }) {
  return (
    <PublicLayout onNavigate={onNavigate} authenticated={authenticated} showSectionLinks={false}>
      <section className="grayva-navy-glow relative overflow-hidden">
        <div className="absolute inset-0 grayva-grid-bg opacity-30" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80"
            style={{ color: COLORS.textOnNavyMuted }}
          >
            <ArrowLeft size={14} /> Back to home
          </button>

          <div className="mt-6 flex items-start gap-3">
            <div className="w-11 h-11 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }}>
              <ShieldCheck size={20} style={{ color: '#9DB8E8' }} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Privacy Policy</h1>
              <p className="mt-2 text-sm" style={{ color: COLORS.textOnNavyMuted }}>
                Last updated: 8 December 2026
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed" style={{ color: COLORS.textOnNavy }}>
            This policy explains how GRAYVA collects, uses, stores, shares and protects personal
            information when schools, administrators, staff, parents and students use the
            platform, and when visitors browse this website.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-14">
          <aside className="hidden lg:block lg:sticky lg:top-24 self-start">
            <div className="rounded-lg p-4" style={{ backgroundColor: '#fff', border: `1px solid ${COLORS.border}` }}>
              <div className="text-[10px] font-semibold uppercase tracking-widest mb-3" style={{ color: COLORS.textSecondary }}>
                On this page
              </div>
              <nav className="space-y-1.5">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-xs leading-5 transition-colors hover:opacity-70"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="space-y-10">
            <div className="rounded-lg p-5" style={{ backgroundColor: '#EDF2FA', border: `1px solid #D5E0F0` }}>
              <p className="text-sm leading-7" style={{ color: COLORS.textPrimary }}>
                <strong>Plain-language summary.</strong> Schools use GRAYVA to manage education
                records. Each school decides what information to collect and is responsible for
                obtaining any required permissions that are specific to its roles. GRAYVA keeps
                schools’ data separated, provides role-based access, and does not sell personal
                information or use student data for advertising.
              </p>
              <p className="mt-2 text-sm leading-7" style={{ color: COLORS.textPrimary }}>
                This policy is written with the Nigeria Data Protection Act 2023 (NDPA) in mind.
                It is a transparency document, not a claim of certification or a substitute for
                legal advice.
              </p>
            </div>

            <Section id="who-we-are" number={1} title="Who we are">
              <p>
                GRAYVA is a multi-tenant school management platform operated by{' '}
                Spatryx (“GRAYVA”, “we”, “us” or “our”).
                We provide the website, web dashboard, application programming interfaces and
                related services that help schools manage their operations.
              </p>
              <p>
                For privacy questions, contact us at <PolicyLink href="mailto:officialgrayva@gmail.com">officialgrayva@gmail.com</PolicyLink>.
                Our postal address is 104 Marian Road, Calabar.
              </p>
            </Section>

            <Section id="scope-and-roles" number={2} title="Scope and roles">
              <p>
                This policy applies to our public website, the school and platform administration
                interfaces, and any related services we provide. It covers school administrators,
                platform administrators, teachers, other school staff, parents or guardians, and
                students whose information is entered by a school.
              </p>
              <p>
                Schools are generally the <strong>data controllers</strong> for the student, staff
                and academic records they enter into GRAYVA, because they decide what to collect
                and why. GRAYVA generally acts as a <strong>data processor</strong> for that
                school-controlled information and processes it on the school’s instructions. For
                website visits, account registration, billing and platform security records,
                GRAYVA generally acts as the controller.
              </p>
              <p>
                If you are a parent, guardian or student asking about school records, please
                contact the relevant school first. We will support the school in responding, but
                the school controls the record.
              </p>
            </Section>

            <Section id="information-we-collect" number={3} title="Information we collect">
              <p>Depending on how the platform is used, we may collect:</p>
              <List
                items={[
                  <>
                    <strong>School and account information:</strong> school name, school type,
                    email address, phone number, address, chosen subdomain, administrator name,
                    role, account status and authentication details. Passwords are stored in
                    hashed form, not as readable text.
                  </>,
                  <>
                    <strong>Staff information:</strong> names, email addresses, phone numbers,
                    roles, class or subject assignments and profile images.
                  </>,
                  <>
                    <strong>Student information:</strong> name, date of birth, gender, student
                    identifier, class and arm, profile image, enrollment status, guardian links,
                    and transfer or graduation details.
                  </>,
                  <>
                    <strong>Parent or guardian information:</strong> name, email address, phone
                    number, relationship to the student and linked children.
                  </>,
                  <>
                    <strong>Academic information:</strong> sessions, terms, classes, arms,
                    subjects, teacher assignments, continuous assessment settings, grading scales,
                    scores, results, report cards, assessment questions, attempts and answers, and
                    proctoring or assessment-integrity events generated by the platform.
                  </>,
                  <>
                    <strong>Attendance information:</strong> dates, class and arm, attendance
                    status, notes recorded by school staff and responses submitted by parents or
                    guardians.
                  </>,
                  <>
                    <strong>Fees, payments and billing information:</strong> fee items, balances,
                    payment records and references, subscription and invoice details, wallet and
                    withdrawal records, and referral rewards. Card and bank payment details are
                    handled by our payment processor; we do not store full card numbers.
                  </>,
                  <>
                    <strong>Communications:</strong> messages, replies, announcements, events,
                    notification delivery records and device push tokens used to send app
                    notifications.
                  </>,
                  <>
                    <strong>Uploaded content:</strong> images, documents and attachments that
                    users choose to upload, such as profile photos or admission documents.
                  </>,
                  <>
                    <strong>Technical and security information:</strong> error logs, request
                    paths, timestamps, status codes, error messages or stack traces, and account
                    or school identifiers associated with a request. Our hosting and content
                    delivery providers may also receive standard technical request information.
                  </>,
                ]}
              />
              <p>
                We do not intentionally collect payment card numbers, government identification
                numbers or biometric data unless a school chooses to upload such information, and
                we ask schools to avoid uploading information they do not need.
              </p>
            </Section>

            <Section id="how-we-use-information" number={4} title="How we use information">
              <List
                items={[
                  'Create and manage school workspaces, user accounts and school subdomains, including email verification and role assignment.',
                  'Enforce school-level separation and role-based permissions so users see only the information their role allows.',
                  'Provide platform features such as enrollment, academic setup, attendance, assessments, results and report cards, fees and communication.',
                  'Process payments and subscriptions, maintain wallet and withdrawal records, and calculate referral rewards.',
                  'Send service emails, in-app notifications and push notifications, and support real-time updates.',
                  'Provide support, diagnose errors, maintain reliability, prevent abuse and apply rate limits.',
                  'When a school uses the admission document scanning feature, send the uploaded document to our AI provider to extract relevant fields for school staff to review. Staff remain responsible for checking the extracted information before saving it.',
                  'Meet legal obligations, respond to lawful requests, enforce our terms and protect the rights, safety and security of users, schools and the platform.',
                  'Understand platform usage in an aggregated or technical way to improve reliability and features.',
                ]}
              />
              <p>
                We do not sell personal information. We do not use student information for
                advertising, and we do not build advertising profiles of students.
              </p>
            </Section>

            <Section id="schools-and-legal-bases" number={5} title="Schools and legal bases">
              <p>
                Schools are responsible for making sure they have a lawful basis for the personal
                information they enter into GRAYVA and for providing appropriate notices to staff,
                parents or guardians and students. Where consent is required — particularly for
                children’s information — the school is responsible for obtaining and recording
                valid consent.
              </p>
              <p>
                Under the NDPA and other applicable law, processing may rely on bases such as
                performing a contract with the school, complying with legal obligations, protecting
                vital interests, performing a public task where applicable, legitimate interests
                that do not override individual rights, or consent where required.
              </p>
              <p>
                Schools should also ensure that information is accurate and up to date, that only
                authorised staff can access it, and that records are kept only as long as needed
                for the school’s purposes and legal obligations.
              </p>
            </Section>

            <Section id="sharing" number={6} title="When we share information">
              <p>We may share personal information in the following circumstances:</p>
              <List
                items={[
                  <>
                    <strong>Within the school:</strong> with administrators, teachers and other
                    staff according to their assigned roles and permissions.
                  </>,
                  <>
                    <strong>With service providers:</strong> with vendors that help us run the
                    platform, such as hosting, database, email delivery, payment processing, media
                    storage, push notifications and AI document extraction providers. They are
                    given access only to what they need to provide their service.
                  </>,
                  <>
                    <strong>For legal or safety reasons:</strong> when required by law, regulation,
                    court order or a competent authority, or when necessary to protect the rights,
                    safety and security of users, schools, the public or the platform.
                  </>,
                  <>
                    <strong>Business changes:</strong> in connection with a merger, acquisition,
                    financing or sale of assets, where information may be transferred as part of
                    the transaction, subject to appropriate confidentiality protections and notice
                    where required.
                  </>,
                  <>
                    <strong>Aggregated or de-identified information:</strong> we may use or share
                    information that cannot reasonably be used to identify a person, for example to
                    report platform reliability.
                  </>,
                ]}
              />
              <p>
                We require service providers to protect information and to use it only for the
                services they provide to us, consistent with their agreements and applicable law.
              </p>
            </Section>

            <Section id="third-party-services" number={7} title="Third-party services">
              <p>
                GRAYVA relies on specialist providers for parts of the service. These currently
                include:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <th className="text-left py-2 pr-4 font-semibold" style={{ color: COLORS.textPrimary }}>Provider or service</th>
                      <th className="text-left py-2 font-semibold" style={{ color: COLORS.textPrimary }}>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Paystack', 'Card and bank payment processing, payment confirmation and related transaction records.'],
                      ['Resend or configured email provider', 'Delivery of service emails such as verification, notifications and account messages.'],
                      ['Cloudinary', 'Storage and delivery of uploaded images and documents.'],
                      ['Firebase Cloud Messaging', 'Delivery of push notifications to registered devices.'],
                      ['Google Gemini', 'Extraction of fields from admission documents when a school uses the scanning feature.'],
                      ['Hosting, database and queue providers', 'Application hosting, PostgreSQL database storage, background job processing and related infrastructure.'],
                      ['Content delivery networks', 'Delivery of website styling and font resources; these providers may receive standard request information.'],
                    ].map(([provider, purpose]) => (
                      <tr key={provider} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        <td className="py-2.5 pr-4 align-top font-medium" style={{ color: COLORS.textPrimary }}>{provider}</td>
                        <td className="py-2.5 align-top">{purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                These providers may process information in countries outside Nigeria and have
                their own privacy notices. We choose providers we believe maintain appropriate
                safeguards and we limit the information shared to what the service requires.
              </p>
            </Section>

            <Section id="retention" number={8} title="How long we keep data">
              <p>
                We keep school and account information for as long as the school’s workspace is
                active and for a reasonable period afterwards to allow for renewal, export,
                dispute resolution or legal compliance. Student, academic, attendance and
                communication records are retained according to the school’s instructions and its
                own retention rules.
              </p>
              <p>
                When a school closes its workspace or asks for deletion, we will delete or
                de-identify information within a reasonable period, unless we are required to keep
                it by law, need it to resolve a dispute, or hold it in backup or security logs for
                a limited period. Payment, tax and accounting records may be kept for the period
                required by applicable law.
              </p>
              <p>
                Error and security logs are kept only as long as needed for troubleshooting,
                security monitoring and abuse prevention.
              </p>
            </Section>

            <Section id="security" number={9} title="How we protect data">
              <p>
                We use technical and organisational measures intended to protect personal
                information, including:
              </p>
              <List
                items={[
                  'School-level separation and tenant-scoped access checks on platform operations.',
                  'Role-based permissions for administrators, teachers, parents, students and platform staff.',
                  'One-way hashing of passwords so that readable passwords are not stored.',
                  'Rate limiting and security headers on the application.',
                  'Access controls for administrative functions and monitoring of error logs.',
                  'Use of HTTPS for connections to the platform in production.',
                ]}
              />
              <p>
                No method of transmission or storage is completely secure. We cannot guarantee
                absolute security, and we do not claim certification under any security standard.
                Users should keep their passwords confidential and school administrators should
                promptly remove access for staff who no longer need it.
              </p>
            </Section>

            <Section id="children" number={10} title="Children and student data">
              <p>
                GRAYVA is intended for use by schools and adult administrators, teachers and
                parents. It is not designed for children to create accounts independently, and we
                do not knowingly allow children to register for the platform on their own.
              </p>
              <p>
                Student information is entered by schools. Schools are responsible for obtaining
                any consent or authorisation required from parents or guardians and for deciding
                how student information is used within the school. We process that information to
                provide the service and do not use it for advertising or sell it.
              </p>
              <p>
                Parents or guardians who want to access, correct or delete a child’s information
                should contact the school. If we become aware that we have collected information
                about a child without appropriate authorisation, we will work with the relevant
                school to address it.
              </p>
            </Section>

            <Section id="your-rights" number={11} title="Your rights">
              <p>
                Depending on your relationship with the platform and applicable law, including the
                NDPA, you may have the right to:
              </p>
              <List
                items={[
                  'Be informed about how your personal information is used.',
                  'Request access to personal information held about you.',
                  'Request correction of inaccurate or incomplete information.',
                  'Request deletion of information that is no longer needed, subject to legal and contractual requirements.',
                  'Request restriction of, or object to, certain processing.',
                  'Request portability of information where applicable.',
                  'Withdraw consent where processing relies on consent, without affecting processing already carried out.',
                  'Complain to the Nigeria Data Protection Commission (NDPC) or another competent authority.',
                ]}
              />
              <p>
                For student or school records, contact the relevant school first because it
                controls those records. For account, website, billing or platform matters, contact
                us at <PolicyLink href="mailto:officialgrayva@gmail.com">officialgrayva@gmail.com</PolicyLink>. We may need to verify
                your identity before acting on a request, and some rights are subject to legal
                exceptions or the school’s instructions.
              </p>
            </Section>

            <Section id="cookies" number={12} title="Cookies and local storage">
              <p>
                The platform primarily uses browser local storage to keep you signed in and to
                remember session preferences. This is essential for the dashboard to work. We do
                not currently use advertising cookies or third-party analytics trackers on the
                website.
              </p>
              <p>
                Our website loads styling and font resources from content delivery networks, and
                our hosting and security providers may process standard request information to
                deliver the site and protect it from abuse. You can clear local storage in your
                browser, but doing so will sign you out.
              </p>
              <p>
                If we introduce non-essential cookies or analytics in the future, we will update
                this policy and, where required, provide a way to manage your choices.
              </p>
            </Section>

            <Section id="international-transfers" number={13} title="International transfers">
              <p>
                Some of our service providers may process information outside Nigeria. Where that
                happens, we take steps designed to ensure the information receives an appropriate
                level of protection consistent with applicable law, including through contractual
                and organisational safeguards with our providers.
              </p>
              <p>
                Schools that have specific data residency or transfer requirements should contact
                us before registering so we can discuss whether the platform can meet them.
              </p>
            </Section>

            <Section id="incidents" number={14} title="Security incidents">
              <p>
                If we become aware of a personal data breach affecting information we control, we
                will investigate, take steps to contain and mitigate it, and notify affected
                schools and the relevant authorities where required by law. Where a breach
                affects school-controlled information, we will cooperate with the school so it can
                meet its own notification obligations.
              </p>
              <p>
                If you suspect a security issue, please contact us at{' '}
                <PolicyLink href="mailto:officialgrayva@gmail.com">officialgrayva@gmail.com</PolicyLink> and avoid sharing sensitive
                information in public channels.
              </p>
            </Section>

            <Section id="changes" number={15} title="Changes to this policy">
              <p>
                We may update this policy as the platform, our providers or the law changes. The
                “last updated” date at the top shows when it was revised. For material changes, we
                will provide notice through the dashboard, by email to school administrators, or
                by a prominent notice on the website where appropriate.
              </p>
              <p>
                Continued use of the platform after an updated policy takes effect means the
                updated policy applies to future use.
              </p>
            </Section>

            <Section id="contact" number={16} title="Contact us">
              <p>
                For questions, requests or complaints about this policy or our handling of
                personal information, contact:
              </p>
              <div className="rounded-lg p-5 not-prose" style={{ backgroundColor: '#fff', border: `1px solid ${COLORS.border}` }}>
                <dl className="space-y-3 text-sm">
                  {[
                    { label: 'Organisation', value: 'Spatryx' },
                    { label: 'Privacy contact', value: <PolicyLink href="mailto:officialgrayva@gmail.com">officialgrayva@gmail.com</PolicyLink> },
                    { label: 'Security contact', value: <PolicyLink href="mailto:officialgrayva@gmail.com">officialgrayva@gmail.com</PolicyLink> },
                    { label: 'Address', value: '104 Marian Road, Calabar' },
                    { label: 'Privacy lead / DPO', value: 'Edwin Chris' },
                    { label: 'Complaints', value: <PolicyLink href="tel:+2347026706857">+2347026706857</PolicyLink> },
                  ].map((row) => (
                    <div key={row.label} className="flex flex-col sm:flex-row sm:gap-3">
                      <dt className="sm:w-40 flex-shrink-0 font-medium" style={{ color: COLORS.textPrimary }}>{row.label}</dt>
                      <dd style={{ color: COLORS.textSecondary }}>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p>
                If you are not satisfied with our response, you may contact the Nigeria Data
                Protection Commission (NDPC) or another competent supervisory authority. For
                student or school records, please also contact the relevant school, which controls
                those records.
              </p>
            </Section>

            <div className="pt-6 flex flex-col sm:flex-row gap-3" style={{ borderTop: `1px solid ${COLORS.border}` }}>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 text-sm font-medium"
                style={{ color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, backgroundColor: '#fff' }}
              >
                <ArrowLeft size={15} /> Back to home
              </button>
              <button
                type="button"
                onClick={() => onNavigate(authenticated ? '/app' : '/register')}
                className="inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 text-sm font-medium text-white"
                style={{ backgroundColor: COLORS.navyAccent }}
              >
                {authenticated ? 'Open dashboard' : 'Register your school'} <ArrowRight size={15} />
              </button>
            </div>
          </article>
        </div>
      </div>
    </PublicLayout>
  )
}
