import { ContactDetails } from '../components/contact/ContactDetails';
import { ContactActions } from '../components/contact/ContactActions';

const ContactPage = () => (
  <div className="grid gap-6 md:grid-cols-3">
    <div className="md:col-span-2 space-y-6">
      <ContactDetails />
    </div>
    <ContactActions />
  </div>
);

export default ContactPage;
