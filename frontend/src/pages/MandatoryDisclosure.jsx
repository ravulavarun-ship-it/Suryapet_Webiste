import axios from "axios";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import {
  getStrapiMediaItems,
  getStrapiMediaUrl,
  getStrapiText,
  STRAPI_URL,
} from "../lib/strapi";

const mandatoryDisclosurePdfUrl = "/pdfs/mandatory-public-disclosure.pdf";

function getFileName(pdfUrl) {
  return pdfUrl.split("/").pop() || "mandatory-disclosure.pdf";
}

function PdfActions({ pdfUrl, previewLabel = "Preview PDF", downloadLabel = "Download PDF" }) {
  const fileName = getFileName(pdfUrl);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/20 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-primary/30"
      >
        <Eye className="h-4 w-4" />
        {previewLabel}
      </a>

      <a
        href={pdfUrl}
        download={fileName}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary/30"
      >
        <Download className="h-4 w-4" />
        {downloadLabel}
      </a>
    </div>
  );
}

export default function MandatoryDisclosure() {
  const [disclosure, setDisclosure] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(mandatoryDisclosurePdfUrl);

  useEffect(() => {
    axios
      .get(`${STRAPI_URL}/api/mandatory-disclosures?populate=*`)
      .then((res) => {
        const latestDisclosure = res.data.data?.[0];
        const document = getStrapiMediaItems(latestDisclosure?.document)[0];
        const documentUrl = getStrapiMediaUrl(document);

        if (latestDisclosure) {
          setDisclosure(latestDisclosure);
        }

        if (documentUrl) {
          setPdfUrl(documentUrl);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const title =
    getStrapiText(disclosure, "title1") || "Mandatory Public Disclosure";

  return (
    <div>
      <PageHero
        title="Mandatory Public Disclosure"
        subtitle="APPENDIX-IX | CBSE REVISED FORMAT"
      />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-10 rounded-2xl border border-border/60 bg-card p-6 shadow-sm md:p-8"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold uppercase text-foreground md:text-3xl">
                  {title}
                </h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  Preview or download the complete mandatory public disclosure
                  PDF document.
                </p>
              </div>

              <PdfActions
                pdfUrl={pdfUrl}
                previewLabel="Preview"
                downloadLabel="Download"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
