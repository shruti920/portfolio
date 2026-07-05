"use client";

import { SectionHeading, Container } from "@/components/ui";

import Availability from "./Availability";
import ContactCard from "./ContactCard";
import contactData from "./contactData";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t-2 border-black bg-paper py-32"
    >
      <Container>

        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              LET'S BUILD
              <br />
              SOMETHING
              <br />
              EXCEPTIONAL.
            </>
          }
          description="I'm always excited to collaborate on impactful software, AI, and full-stack products. If you have an opportunity or simply want to connect, let's talk."
          accent="text-blue"
        />

        <div className="grid gap-16 lg:grid-cols-2">

          <Availability
            items={contactData.availability}
          />

          <div className="space-y-6">

            {contactData.socials.map((item) => (

              <ContactCard
                key={item.title}
                {...item}
              />

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}