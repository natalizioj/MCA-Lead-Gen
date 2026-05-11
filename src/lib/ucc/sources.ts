// Public UCC-1 filing sources, by state. Each Secretary of State publishes
// filings differently — some have bulk data downloads, some require subscription,
// some are search-only. This registry is the system of record for where we pull
// data from and which fields are exposed.
//
// IMPORTANT: respect each portal's Terms of Use. Most allow programmatic bulk
// downloads of public records data; some require an executed Bulk Data Agreement.
// When in doubt, fall back to vendors (UCC.com, Lien Solutions, CSC, Wolters Kluwer).

export type UccSourceFormat = "csv" | "tsv" | "xml" | "fixed";

export interface UccSource {
  state: string;             // 2-letter code
  name: string;              // public-facing portal name
  url: string;               // landing page or feed URL
  bulkDataAvailable: boolean;
  bulkDataNotes?: string;
  vendor?: string;           // fallback vendor name
  fieldMap: {                // common CSV/feed columns → our normalized fields
    filingNumber: string[];
    filingDate: string[];
    filingType?: string[];
    debtorName: string[];
    debtorDba?: string[];
    debtorAddress?: string[];
    debtorCity?: string[];
    debtorState?: string[];
    debtorZip?: string[];
    securedParty: string[];
    securedPartyAddress?: string[];
    collateral?: string[];
  };
}

export const UCC_SOURCES: UccSource[] = [
  {
    state: "CA",
    name: "California Secretary of State — Business Search / UCC Connect",
    url: "https://bizfileonline.sos.ca.gov/search/ucc",
    bulkDataAvailable: true,
    bulkDataNotes: "Bulk subscription via California Business Connect; export CSV.",
    fieldMap: {
      filingNumber: ["FILING_NUMBER", "FilingNumber", "FilingNum"],
      filingDate: ["FILING_DATE", "FilingDate"],
      filingType: ["FILING_TYPE", "FilingType"],
      debtorName: ["DEBTOR_NAME", "DebtorName"],
      debtorAddress: ["DEBTOR_ADDRESS1", "DebtorAddress1"],
      debtorCity: ["DEBTOR_CITY", "DebtorCity"],
      debtorState: ["DEBTOR_STATE", "DebtorState"],
      debtorZip: ["DEBTOR_ZIP", "DebtorZip"],
      securedParty: ["SECURED_PARTY_NAME", "SecuredPartyName"],
      securedPartyAddress: ["SECURED_PARTY_ADDRESS1", "SecuredPartyAddress1"],
      collateral: ["COLLATERAL", "Collateral"]
    }
  },
  {
    state: "FL",
    name: "Florida Secured Transaction Registry (Sunbiz)",
    url: "https://www.floridaucc.com/uccfsweb",
    bulkDataAvailable: true,
    bulkDataNotes: "Daily UCC index file available via FTP under Public Records request.",
    fieldMap: {
      filingNumber: ["FilingNumber", "DocumentNumber"],
      filingDate: ["FilingDate"],
      filingType: ["FilingType"],
      debtorName: ["DebtorName", "OrgName"],
      debtorAddress: ["DebtorAddress1"],
      debtorCity: ["DebtorCity"],
      debtorState: ["DebtorState"],
      debtorZip: ["DebtorZip"],
      securedParty: ["SecuredPartyName"],
      collateral: ["CollateralDescription"]
    }
  },
  {
    state: "TX",
    name: "Texas SOSDirect — UCC",
    url: "https://www.sos.state.tx.us/ucc/index.shtml",
    bulkDataAvailable: true,
    bulkDataNotes: "Bulk via TX SOS subscription; weekly fixed-width files.",
    fieldMap: {
      filingNumber: ["FILE_NUMBER", "FileNo"],
      filingDate: ["FILE_DATE"],
      debtorName: ["DEBTOR_NAME"],
      debtorAddress: ["DEBTOR_ADDRESS"],
      debtorCity: ["DEBTOR_CITY"],
      debtorState: ["DEBTOR_STATE"],
      debtorZip: ["DEBTOR_ZIP"],
      securedParty: ["SECURED_PARTY_NAME"],
      collateral: ["COLLATERAL_DESCRIPTION"]
    }
  },
  {
    state: "NY",
    name: "New York Department of State — UCC Search",
    url: "https://appext20.dos.ny.gov/pls/ucc_public/web_search.main_frame",
    bulkDataAvailable: false,
    bulkDataNotes: "Public web search only; use a data vendor for bulk.",
    vendor: "Lien Solutions / Wolters Kluwer",
    fieldMap: {
      filingNumber: ["FileNumber"],
      filingDate: ["FileDate"],
      debtorName: ["DebtorName"],
      securedParty: ["SecuredPartyName"]
    }
  },
  {
    state: "IL",
    name: "Illinois Secretary of State — UCC",
    url: "https://www.ilsos.gov/uccsearch/",
    bulkDataAvailable: true,
    bulkDataNotes: "Bulk data agreement required; monthly delta files.",
    fieldMap: {
      filingNumber: ["FilingNumber"],
      filingDate: ["FilingDate"],
      debtorName: ["DebtorName"],
      debtorAddress: ["Address1"],
      debtorCity: ["City"],
      debtorState: ["State"],
      debtorZip: ["Zip"],
      securedParty: ["SecuredPartyName"]
    }
  }
  // Add more states as you license their data.
];

// Known MCA / alt-finance funders. When we see one of these as the secured
// party, the prospect is HIGH PRIORITY for renewal/refinance outreach — they're
// already comfortable with this product and a 6 – 14 month-old filing is prime
// renewal territory.
export const MCA_FUNDERS = new Set<string>(
  [
    "OnDeck", "OnDeck Capital", "On Deck Capital",
    "Forward Financing", "Forward Finance",
    "Lendio",
    "Credibly",
    "Rapid Finance", "Rapid Capital Funding",
    "Kapitus",
    "CAN Capital",
    "Pearl Capital",
    "Funding Circle",
    "BlueVine",
    "Headway Capital",
    "Fora Financial",
    "Yellowstone Capital",
    "Everest Business Funding",
    "World Business Lenders",
    "Mantis Funding",
    "GRP Funding",
    "Newco Capital",
    "LG Funding"
  ].map((s) => s.toUpperCase())
);

export function isMcaSecuredParty(name: string): boolean {
  return MCA_FUNDERS.has(name.toUpperCase().replace(/[.,]/g, "").trim());
}
