'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import ContactSection from '@/components/ContactSection';
import { companyLinks, contactEmail } from '@/data/siteLinks';
import { motion } from 'framer-motion';

const orcidId = '0009-0004-6200-4231';
const paragraphStyle = { fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--secondary)', marginBottom: '1.5rem' };
const companyLinksByTitle = new Map([
  ['ThumbsAd', companyLinks.thumbsAd],
  ['TruOpt.ai', companyLinks.truOpt],
]);

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <section className="section" style={{ minHeight: '60vh', paddingTop: '8rem' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="title" style={{ textAlign: 'left', marginBottom: '3rem' }}>{t.about.title}</h1>
            
            <div className="about-content" style={{ display: 'block', overflow: 'hidden' }}>
              <div className="about-image-wrapper" style={{ 
                float: 'right', 
                margin: '0 0 2rem 2rem', 
                width: '100%', 
                maxWidth: '350px', 
                borderRadius: '1.5rem', 
                overflow: 'hidden',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
              }}>
                <Image
                  src="/deniz-tekbas-foto.jpeg"
                  alt="Deniz Tekbaş"
                  width={700}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 350px"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  priority
                />
              </div>

              <div>
                {t.about.fullText.map((paragraph, index) => {
                  const isTitleAndContent = paragraph.startsWith('**') && paragraph.includes('**\n');
                  if (isTitleAndContent) {
                    const parts = paragraph.split('**\n');
                    const title = parts[0].replace('**', '');
                    const content = parts[1];
                    const companyHref = companyLinksByTitle.get(title)?.[lang];
                    return (
                      <div key={index} style={{ marginBottom: '1.5rem', clear: 'none' }}>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '0.5rem' }}>
                          {companyHref ? (
                            <a href={companyHref} style={{ textDecoration: 'underline' }}>{title}</a>
                          ) : title}
                        </h3>
                        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--secondary)' }}>{content}</p>
                      </div>
                    );
                  }

                  const isFullyBold = paragraph.startsWith('**') && paragraph.endsWith('**');
                  if (isFullyBold) {
                    return (
                      <p key={index} style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--foreground)', fontWeight: 700, marginBottom: '1.5rem' }}>
                        {paragraph.replace(/\*\*/g, '')}
                      </p>
                    );
                  }

                  return (
                    <p key={index} style={paragraphStyle}>
                      {paragraph}
                    </p>
                  );
                })}
                <p style={paragraphStyle}>{t.about.academicContributions}</p>
                <p style={{ ...paragraphStyle, display: 'flex', flexWrap: 'wrap', gap: '0.25rem 1rem' }}>
                  <a href={`https://orcid.org/${orcidId}`} style={{ textDecoration: 'underline' }}>
                    ORCID iD · {orcidId}
                  </a>
                  <a href="https://www.researchgate.net/profile/Deniz-Tekbas" style={{ textDecoration: 'underline' }}>
                    ResearchGate
                  </a>
                  <a href="https://www.linkedin.com/in/deniz-tekbas/" style={{ textDecoration: 'underline' }}>
                    LinkedIn
                  </a>
                </p>
                <p style={paragraphStyle}>{t.about.conclusion}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <ContactSection email={contactEmail} />
    </>
  );
}
