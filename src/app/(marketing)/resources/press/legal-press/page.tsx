import Image from "next/image";
import Link from "next/link";

export default function PressReleaseLegalPage() {
  return (
    <main className="w-full bg-white text-black">
      {/* Main content container */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Official Press Release
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600">
            Legal Advisory & Appointment of Legal Firm
          </p>

          {/* Logo */}
          <div className="w-full mt-6 flex justify-center">
            <Image
            src="/og-image.png"
            alt="SHV Groups Pvt. Ltd."
            width={240}
            height={240}
            priority
            />

          </div>

          {/* Press Content */}
          <div className="mt-10 flex flex-col gap-6 text-left">

            <p className="text-sm text-gray-500">
              New Delhi, India | December 9, 2025
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              SHV Groups Pvt. Ltd., a duly incorporated <strong>Private Limited Company</strong>,
              hereby issues this official legal advisory reaffirming its commitment to
              maintaining the highest standards of professional integrity, digital safety,
              and reputational protection across all its operations and associated entities.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Any act of <strong>defamation, cyberbullying, cyber harassment, misinformation,
              impersonation, reputational harm, or malicious activity</strong>, whether direct
              or indirect, directed toward <strong>SHV Groups Pvt. Ltd.</strong> or any of its
              associated individuals, companies, products, services, intellectual property,
              or digital assets, will be addressed in accordance with applicable laws of India.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              SHV Groups Pvt. Ltd. reserves the right to initiate <strong>appropriate civil and/or
              criminal proceedings</strong> under relevant legal frameworks, including the
              Information Technology Act, 2000, the Indian Penal Code, and other applicable statutes.
            </p>

            <h2 className="text-2xl font-semibold mt-6">
              Appointment of Legal Counsel
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              As part of its strengthened legal and compliance framework, SHV Groups Pvt. Ltd.
              has officially appointed <strong>Law Point</strong> as its legal firm.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              <strong>Concerned Office:</strong><br />
              Law Point<br />
              Chamber No. 234,<br />
              2nd Floor, D Block,<br />
              Additional Building Complex,<br />
              Supreme Court of India, New Delhi
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              All legal communications, notices, and proceedings concerning SHV Groups Pvt. Ltd.
              shall be handled exclusively through the appointed legal firm.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800 font-medium">
              SHV Groups Pvt. Ltd. follows a strict <strong>zero-tolerance policy</strong> toward
              defamation, cyber harassment, and reputational harm and remains committed to
              safeguarding its ecosystem through lawful and transparent means.
            </p>

          </div>

          {/* PDF Download Section */}
          <div className="mt-14 w-full flex justify-center">
            <Link
              href="/press/SHV_Groups_Official_Legal_Press_Release.pdf"
              target="_blank"
              className="flex items-center gap-4 border border-gray-300 rounded-xl px-6 py-4 hover:bg-gray-50 transition"
            >

              <div className="text-left">
                <p className="text-base font-medium">
                  Download Official Legal Press Release
                </p>
                <p className="text-sm text-gray-500">
                  PDF • Official signed document
                </p>
              </div>
            </Link>
          </div> 

        </div>
      </section>
    </main>
  );
}
