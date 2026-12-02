import { Reveal } from '../../ui/Reveal';
import { Container } from '../../ui/Container';

export function ChairmanMessage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container size="prose">
        <Reveal>
          <div className="border-t-2 border-torch-600 pt-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">A message from the Chairman</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-gray-700">
              <p>
                Dear Valued Members and Stakeholders, welcome and thank you for visiting GESOPS&rsquo; website, which is designed to make your online experience simple and convenient.
              </p>
              <p>
                GESOPS began its journey in April 2016 as one of the pioneer public sector occupational pension schemes in the country. Today, it is the largest occupational pension scheme, with a membership of over 320,000 and the largest asset base. Having been in operation for only four years, GESOPS is a relatively young scheme, however, our focus on excellence and innovation is poised to propel us into a benchmark scheme in Ghana and beyond.
              </p>
              <p>
                Guided by our core values of reliability, integrity, efficiency, professionalism, transparency and accountability, we are committed to ensuring that we first and foremost protect and grow the funds of the Scheme over time, whilst ensuring a superior customer experience for our members.
              </p>
              <p>
                We believe our journey towards excellence has only just begun, as we have set our sights even higher to elevate our standards for governance and management, become industry pace setters in leveraging technology and deliver exceptional value to our members and stakeholders.
              </p>
              <p>
                Through this website, we will inform you about our operations, provide a platform for interaction with our members and stakeholders and receive valuable feedback for the improvement of the Scheme. Enjoy your browsing experience and stay engaged with us.
              </p>
            </div>
            <div className="mt-8 font-display font-semibold text-ink">Chairman, Board of Trustees</div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
