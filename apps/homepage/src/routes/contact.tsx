
import { Title, Meta } from "@solidjs/meta";

import DefaultSection from "../components/common/DefaultSection";
import SocialSearch from "../components/social/SocialSearch";
import { contactData } from "../data/contactData";

export default function Contact() {
  return (
    <main class="mx-auto max-w-5xl px-4 py-12">
      <Title>Contact | starbag.dev</Title>

      <Meta
        name="description"
        content="Get in touch with starbag, a developer interested in software engineering, web development and game development."
      />

      <div class="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <DefaultSection
          heading={contactData.heading}
          title={contactData.title}
          description={contactData.description}
          availableContacts={contactData.contacts}
        />

        <div class="md:sticky md:top-8">
          <SocialSearch />
        </div>
      </div>
    </main>
  );
}
