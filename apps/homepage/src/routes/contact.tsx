import DefaultSection from '../components/smallComponents/defaultSection';
import { contactData } from '../data/contact-data';

export default function Contact() {
    return (
        <main class="mx-auto max-w-4xl px-4 py-12">
            <DefaultSection
                heading={contactData.heading}
                title={contactData.title}
                description={contactData.description}
                availableContacts={contactData.contacts}
            >

            </DefaultSection>
        </main>
    )
}