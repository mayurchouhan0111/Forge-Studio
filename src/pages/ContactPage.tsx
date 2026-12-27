import React from 'react';
import SeoMeta from '../components/SeoMeta';
import Contact from '../components/Contact';
import { ROUTES } from '../config/site';

const ContactPage: React.FC = () => {
  return (
    <div>
      <SeoMeta
        title="Contact VBUILD"
        description="Start a project inquiry, white-label agency partnership discussion, strategy consultation request, or product demo request."
        path={ROUTES.contact}
      />
      <Contact />
    </div>
  );
};

export default ContactPage;
