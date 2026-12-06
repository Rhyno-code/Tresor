// Shared domain data & client storage helpers for Tresor post-login modules

export interface SecurityHolding {
  id: string;
  isin: string;
  code: string;
  name: string;
  type: "BTA" | "OTA";
  svtBank: string;
  depositoryAccount: string;
  nominalFcfa: number;
  purchaseCostFcfa: number;
  annualRatePct: number;
  couponFrequency: "Zero-Coupon (Discount)" | "Semi-Annual" | "Annual";
  issueDate: string;
  maturityDate: string;
  daysRemaining: number;
  accruedInterestFcfa: number;
  autoRoll: boolean;
  autoRollMode: "principal_only" | "principal_and_yield";
  minFloorRatePct: number;
}

export interface CashflowEvent {
  id: string;
  date: string;
  monthLabel: string;
  holdingId: string;
  securityCode: string;
  eventType: "Coupon" | "Principal Redemption";
  amountFcfa: number;
  svtBank: string;
  status: "Scheduled" | "Confirmed";
}

export interface PrimaryAuction {
  id: string;
  isin: string;
  code: string;
  title: string;
  type: "BTA" | "OTA";
  tenureLabel: string;
  tenureDays: number;
  offeredVolumeFcfa: number;
  indicativeRatePct: number;
  couponRatePct: number | null;
  auctionDate: string;
  settlementDate: string;
  cutoffTimeWat: string;
  minRetailFcfa: number;
  nominalUnitFcfa: number;
  status: "Open for Bidding" | "Closing Soon" | "Upcoming";
  issuer: string;
  centralDepository: string;
  summary: string;
}

export interface SubmittedBid {
  id: string;
  auctionId: string;
  auctionCode: string;
  securityTitle: string;
  type: "BTA" | "OTA";
  bidMode: "NCB" | "CB";
  competitiveYieldPct: number | null;
  ClearingRatePct: number;
  requestedNominalFcfa: number;
  allottedNominalFcfa: number;
  estimatedSettlementFcfa: number;
  svtBank: string;
  submittedAt: string;
  settlementDate: string;
  status: "Pending Auction" | "Allotted" | "Settled";
}

export interface SecondaryListing {
  id: string;
  isin: string;
  securityCode: string;
  securityName: string;
  type: "BTA" | "OTA";
  couponPct: number;
  maturityDate: string;
  daysToMaturity: number;
  sellerSvtBank: string;
  availableNominalFcfa: number;
  minLotFcfa: number;
  cleanPricePct: number;
  accruedPct: number;
  dirtyPricePct: number;
  impliedYtmPct: number;
}

export interface SecondaryOrder {
  id: string;
  side: "BUY" | "SELL";
  listingId?: string;
  securityCode: string;
  securityName: string;
  nominalFcfa: number;
  cleanPricePct: number;
  impliedYtmPct: number;
  totalSettlementFcfa: number;
  svtBank: string;
  clearingCycle: string;
  createdAt: string;
  status: "Open on Book" | "T+2 Clearing" | "Settled" | "Cancelled";
}

export interface LedgerEntry {
  id: string;
  date: string;
  reference: string;
  category: "Deposit" | "Auction" | "Marketplace" | "Coupon" | "Withdrawal";
  description: string;
  channel: string;
  direction: "credit" | "debit";
  amountFcfa: number;
  balanceAfterFcfa: number;
  status: "Completed" | "Processing";
}

export function formatFcfa(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} FCFA`;
}

export const INITIAL_HOLDINGS: SecurityHolding[] = [
  {
    id: "hld-bta-26w",
    isin: "CM0000026184",
    code: "CM-BTA-26W-2027",
    name: "Republic of Cameroon BTA 26-Week Treasury Bill",
    type: "BTA",
    svtBank: "SCB Cameroun",
    depositoryAccount: "BEAC-CRCT-849201",
    nominalFcfa: 3000000,
    purchaseCostFcfa: 2909800,
    annualRatePct: 6.2,
    couponFrequency: "Zero-Coupon (Discount)",
    issueDate: "2026-09-16",
    maturityDate: "2027-03-17",
    daysRemaining: 105,
    accruedInterestFcfa: 38900,
    autoRoll: true,
    autoRollMode: "principal_only",
    minFloorRatePct: 5.75,
  },
  {
    id: "hld-bta-52w",
    isin: "CM0000052091",
    code: "CM-BTA-52W-2027",
    name: "Republic of Cameroon BTA 52-Week Treasury Bill",
    type: "BTA",
    svtBank: "Société Générale Cameroun",
    depositoryAccount: "BEAC-CRCT-849202",
    nominalFcfa: 4000000,
    purchaseCostFcfa: 3747000,
    annualRatePct: 6.75,
    couponFrequency: "Zero-Coupon (Discount)",
    issueDate: "2026-07-08",
    maturityDate: "2027-07-07",
    daysRemaining: 217,
    accruedInterestFcfa: 108500,
    autoRoll: false,
    autoRollMode: "principal_and_yield",
    minFloorRatePct: 6.0,
  },
  {
    id: "hld-ota-3y",
    isin: "CM0000039412",
    code: "CM-OTA-03Y-2029",
    name: "Republic of Cameroon OTA 3-Year 7.80% Bond",
    type: "OTA",
    svtBank: "SCB Cameroun",
    depositoryAccount: "BEAC-CRCT-849201",
    nominalFcfa: 5000000,
    purchaseCostFcfa: 5000000,
    annualRatePct: 7.8,
    couponFrequency: "Semi-Annual",
    issueDate: "2026-02-15",
    maturityDate: "2029-02-15",
    daysRemaining: 806,
    accruedInterestFcfa: 114800,
    autoRoll: false,
    autoRollMode: "principal_only",
    minFloorRatePct: 7.0,
  },
  {
    id: "hld-ota-5y",
    isin: "CM0000058820",
    code: "CM-OTA-05Y-2031",
    name: "Republic of Cameroon OTA 5-Year 8.25% Bond",
    type: "OTA",
    svtBank: "Ecobank Cameroun",
    depositoryAccount: "BEAC-CRCT-849209",
    nominalFcfa: 3000000,
    purchaseCostFcfa: 2970000,
    annualRatePct: 8.25,
    couponFrequency: "Semi-Annual",
    issueDate: "2026-05-20",
    maturityDate: "2031-05-20",
    daysRemaining: 1630,
    accruedInterestFcfa: 8250,
    autoRoll: false,
    autoRollMode: "principal_only",
    minFloorRatePct: 7.5,
  },
];

export const CASHFLOWS_12M: CashflowEvent[] = [
  {
    id: "cf-1",
    date: "2027-02-15",
    monthLabel: "Feb 2027",
    holdingId: "hld-ota-3y",
    securityCode: "CM-OTA-03Y-2029",
    eventType: "Coupon",
    amountFcfa: 195000,
    svtBank: "SCB Cameroun",
    status: "Confirmed",
  },
  {
    id: "cf-2",
    date: "2027-03-17",
    monthLabel: "Mar 2027",
    holdingId: "hld-bta-26w",
    securityCode: "CM-BTA-26W-2027",
    eventType: "Principal Redemption",
    amountFcfa: 3000000,
    svtBank: "SCB Cameroun",
    status: "Confirmed",
  },
  {
    id: "cf-3",
    date: "2027-05-20",
    monthLabel: "May 2027",
    holdingId: "hld-ota-5y",
    securityCode: "CM-OTA-05Y-2031",
    eventType: "Coupon",
    amountFcfa: 123750,
    svtBank: "Ecobank Cameroun",
    status: "Scheduled",
  },
  {
    id: "cf-4",
    date: "2027-07-07",
    monthLabel: "Jul 2027",
    holdingId: "hld-bta-52w",
    securityCode: "CM-BTA-52W-2027",
    eventType: "Principal Redemption",
    amountFcfa: 4000000,
    svtBank: "Société Générale Cameroun",
    status: "Scheduled",
  },
  {
    id: "cf-5",
    date: "2027-08-15",
    monthLabel: "Aug 2027",
    holdingId: "hld-ota-3y",
    securityCode: "CM-OTA-03Y-2029",
    eventType: "Coupon",
    amountFcfa: 195000,
    svtBank: "SCB Cameroun",
    status: "Scheduled",
  },
  {
    id: "cf-6",
    date: "2027-11-20",
    monthLabel: "Nov 2027",
    holdingId: "hld-ota-5y",
    securityCode: "CM-OTA-05Y-2031",
    eventType: "Coupon",
    amountFcfa: 123750,
    svtBank: "Ecobank Cameroun",
    status: "Scheduled",
  },
];

export const AUCTIONS: PrimaryAuction[] = [
  {
    id: "auc-bta-13w-dec",
    isin: "CM0000013904",
    code: "CM-BTA-13W-DEC26",
    title: "Cameroon BTA 13-Week Treasury Bill",
    type: "BTA",
    tenureLabel: "13 Weeks (91 Days)",
    tenureDays: 91,
    offeredVolumeFcfa: 15000000000,
    indicativeRatePct: 5.85,
    couponRatePct: null,
    auctionDate: "2026-12-08",
    settlementDate: "2026-12-10",
    cutoffTimeWat: "09:30 WAT",
    minRetailFcfa: 100000,
    nominalUnitFcfa: 1000000,
    status: "Closing Soon",
    issuer: "Ministry of Finance — Republic of Cameroon",
    centralDepository: "BEAC / CRCT Central Depository",
    summary:
      "Short-duration zero-coupon sovereign bill issued at a discount to par. Ideal for 90-day treasury cash management with full sovereign backing.",
  },
  {
    id: "auc-bta-52w-dec",
    isin: "CM0000052918",
    code: "CM-BTA-52W-DEC26",
    title: "Cameroon BTA 52-Week Treasury Bill",
    type: "BTA",
    tenureLabel: "52 Weeks (364 Days)",
    tenureDays: 364,
    offeredVolumeFcfa: 20000000000,
    indicativeRatePct: 6.75,
    couponRatePct: null,
    auctionDate: "2026-12-15",
    settlementDate: "2026-12-17",
    cutoffTimeWat: "09:30 WAT",
    minRetailFcfa: 100000,
    nominalUnitFcfa: 1000000,
    status: "Open for Bidding",
    issuer: "Ministry of Finance — Republic of Cameroon",
    centralDepository: "BEAC / CRCT Central Depository",
    summary:
      "One-year benchmark zero-coupon bill eligible for automated maturity rollover (Auto-Roll) through participating SVT dealer banks.",
  },
  {
    id: "auc-ota-3y-dec",
    isin: "CM0000039801",
    code: "CM-OTA-03Y-DEC26",
    title: "Cameroon OTA 3-Year 7.80% Assimilable Bond",
    type: "OTA",
    tenureLabel: "3 Years (1,095 Days)",
    tenureDays: 1095,
    offeredVolumeFcfa: 25000000000,
    indicativeRatePct: 7.85,
    couponRatePct: 7.8,
    auctionDate: "2026-12-22",
    settlementDate: "2026-12-24",
    cutoffTimeWat: "09:30 WAT",
    minRetailFcfa: 200000,
    nominalUnitFcfa: 1000000,
    status: "Open for Bidding",
    issuer: "Ministry of Finance — Republic of Cameroon",
    centralDepository: "BEAC / CRCT Central Depository",
    summary:
      "Medium-term coupon-bearing sovereign bond paying fixed semi-annual interest with full principal redemption at maturity.",
  },
  {
    id: "auc-ota-5y-jan",
    isin: "CM0000059102",
    code: "CM-OTA-05Y-JAN27",
    title: "Cameroon OTA 5-Year 8.25% Infrastructure Bond",
    type: "OTA",
    tenureLabel: "5 Years (1,825 Days)",
    tenureDays: 1825,
    offeredVolumeFcfa: 35000000000,
    indicativeRatePct: 8.3,
    couponRatePct: 8.25,
    auctionDate: "2027-01-12",
    settlementDate: "2027-01-14",
    cutoffTimeWat: "09:30 WAT",
    minRetailFcfa: 200000,
    nominalUnitFcfa: 1000000,
    status: "Upcoming",
    issuer: "Ministry of Finance — Republic of Cameroon",
    centralDepository: "BEAC / CRCT Central Depository",
    summary:
      "Five-year sovereign benchmark bond financing national infrastructure priorities with attractive semi-annual tax-advantaged coupons.",
  },
];

export const INITIAL_MY_BIDS: SubmittedBid[] = [
  {
    id: "BID-2026-9041",
    auctionId: "auc-bta-13w-dec",
    auctionCode: "CM-BTA-13W-DEC26",
    securityTitle: "Cameroon BTA 13-Week Treasury Bill",
    type: "BTA",
    bidMode: "NCB",
    competitiveYieldPct: null,
    ClearingRatePct: 5.85,
    requestedNominalFcfa: 500000,
    allottedNominalFcfa: 0,
    estimatedSettlementFcfa: 492812,
    svtBank: "SCB Cameroun",
    submittedAt: "2026-12-01 14:22 WAT",
    settlementDate: "2026-12-10",
    status: "Pending Auction",
  },
  {
    id: "BID-2026-8812",
    auctionId: "auc-bta-26w-sep",
    auctionCode: "CM-BTA-26W-SEP26",
    securityTitle: "Cameroon BTA 26-Week Treasury Bill",
    type: "BTA",
    bidMode: "NCB",
    competitiveYieldPct: null,
    ClearingRatePct: 6.2,
    requestedNominalFcfa: 3000000,
    allottedNominalFcfa: 3000000,
    estimatedSettlementFcfa: 2909800,
    svtBank: "SCB Cameroun",
    submittedAt: "2026-09-14 11:05 WAT",
    settlementDate: "2026-09-16",
    status: "Settled",
  },
  {
    id: "BID-2026-8540",
    auctionId: "auc-ota-5y-may",
    auctionCode: "CM-OTA-05Y-MAY26",
    securityTitle: "Cameroon OTA 5-Year 8.25% Bond",
    type: "OTA",
    bidMode: "CB",
    competitiveYieldPct: 8.3,
    ClearingRatePct: 8.25,
    requestedNominalFcfa: 3000000,
    allottedNominalFcfa: 3000000,
    estimatedSettlementFcfa: 2970000,
    svtBank: "Ecobank Cameroun",
    submittedAt: "2026-05-18 08:48 WAT",
    settlementDate: "2026-05-20",
    status: "Settled",
  },
];

export const MARKETPLACE_LISTINGS: SecondaryListing[] = [
  {
    id: "lst-101",
    isin: "CM0000058820",
    securityCode: "CM-OTA-05Y-2031",
    securityName: "Cameroon OTA 5Y 8.25% (May 2031)",
    type: "OTA",
    couponPct: 8.25,
    maturityDate: "2031-05-20",
    daysToMaturity: 1630,
    sellerSvtBank: "Société Générale Cameroun",
    availableNominalFcfa: 8000000,
    minLotFcfa: 200000,
    cleanPricePct: 99.15,
    accruedPct: 0.28,
    dirtyPricePct: 99.43,
    impliedYtmPct: 8.48,
  },
  {
    id: "lst-102",
    isin: "CM0000039412",
    securityCode: "CM-OTA-03Y-2029",
    securityName: "Cameroon OTA 3Y 7.80% (Feb 2029)",
    type: "OTA",
    couponPct: 7.8,
    maturityDate: "2029-02-15",
    daysToMaturity: 806,
    sellerSvtBank: "SCB Cameroun",
    availableNominalFcfa: 5000000,
    minLotFcfa: 100000,
    cleanPricePct: 99.6,
    accruedPct: 2.3,
    dirtyPricePct: 101.9,
    impliedYtmPct: 7.98,
  },
  {
    id: "lst-103",
    isin: "CM0000052091",
    securityCode: "CM-BTA-52W-2027",
    securityName: "Cameroon BTA 52W Zero-Coupon (Jul 2027)",
    type: "BTA",
    couponPct: 0,
    maturityDate: "2027-07-07",
    daysToMaturity: 217,
    sellerSvtBank: "Ecobank Cameroun",
    availableNominalFcfa: 6500000,
    minLotFcfa: 100000,
    cleanPricePct: 96.12,
    accruedPct: 0,
    dirtyPricePct: 96.12,
    impliedYtmPct: 6.79,
  },
  {
    id: "lst-104",
    isin: "CM0000026184",
    securityCode: "CM-BTA-26W-2027",
    securityName: "Cameroon BTA 26W Zero-Coupon (Mar 2027)",
    type: "BTA",
    couponPct: 0,
    maturityDate: "2027-03-17",
    daysToMaturity: 105,
    sellerSvtBank: "UBA Cameroun",
    availableNominalFcfa: 4000000,
    minLotFcfa: 100000,
    cleanPricePct: 98.24,
    accruedPct: 0,
    dirtyPricePct: 98.24,
    impliedYtmPct: 6.23,
  },
];

export const INITIAL_MY_ORDERS: SecondaryOrder[] = [
  {
    id: "ORD-2026-4410",
    side: "SELL",
    securityCode: "CM-OTA-03Y-2029",
    securityName: "Cameroon OTA 3Y 7.80% (Feb 2029)",
    nominalFcfa: 1000000,
    cleanPricePct: 100.1,
    impliedYtmPct: 7.74,
    totalSettlementFcfa: 1024000,
    svtBank: "SCB Cameroun",
    clearingCycle: "T+2 CRCT DvP",
    createdAt: "2026-11-29",
    status: "Open on Book",
  },
  {
    id: "ORD-2026-4198",
    side: "BUY",
    listingId: "lst-103",
    securityCode: "CM-BTA-52W-2027",
    securityName: "Cameroon BTA 52W Zero-Coupon (Jul 2027)",
    nominalFcfa: 500000,
    cleanPricePct: 96.12,
    impliedYtmPct: 6.79,
    totalSettlementFcfa: 481320,
    svtBank: "SCB Cameroun",
    clearingCycle: "T+2 CRCT DvP",
    createdAt: "2026-11-18",
    status: "Settled",
  },
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: "TX-9924",
    date: "2026-12-01",
    reference: "TR-BID-9041",
    category: "Auction",
    description: "Escrow Reservation — BTA 13W Dec 2026 Bid (NCB)",
    channel: "SCB Cameroun SVT Escrow",
    direction: "debit",
    amountFcfa: 492812,
    balanceAfterFcfa: 3450000,
    status: "Processing",
  },
  {
    id: "TX-9881",
    date: "2026-11-25",
    reference: "MOMO-8472910",
    category: "Deposit",
    description: "Mobile Money Funding — +237 677 •• •• 41",
    channel: "MTN Mobile Money",
    direction: "credit",
    amountFcfa: 1200000,
    balanceAfterFcfa: 3942812,
    status: "Completed",
  },
  {
    id: "TX-9750",
    date: "2026-11-20",
    reference: "CPN-OTA5Y-1126",
    category: "Coupon",
    description: "Semi-Annual Coupon Credit — CM-OTA-05Y-2031 (8.25%)",
    channel: "BEAC / Ecobank Custody",
    direction: "credit",
    amountFcfa: 123750,
    balanceAfterFcfa: 2742812,
    status: "Completed",
  },
  {
    id: "TX-9690",
    date: "2026-11-18",
    reference: "OTC-ORD-4198",
    category: "Marketplace",
    description: "Secondary Purchase T+2 Settlement — CM-BTA-52W-2027",
    channel: "CRCT DvP Settlement",
    direction: "debit",
    amountFcfa: 481320,
    balanceAfterFcfa: 2619062,
    status: "Completed",
  },
  {
    id: "TX-9512",
    date: "2026-11-04",
    reference: "SYSTAC-2026-1104",
    category: "Deposit",
    description: "CEMAC Bank Wire Deposit — Ref TR-ESCROW-8492",
    channel: "SCB Cameroun RIB Wire",
    direction: "credit",
    amountFcfa: 3000000,
    balanceAfterFcfa: 3100382,
    status: "Completed",
  },
  {
    id: "TX-9401",
    date: "2026-10-22",
    reference: "WD-RIB-4402",
    category: "Withdrawal",
    description: "Payout to Linked CEMAC RIB (SCB ••••8901)",
    channel: "SYSTAC Bank Transfer",
    direction: "debit",
    amountFcfa: 450000,
    balanceAfterFcfa: 100382,
    status: "Completed",
  },
];

// Lightweight client storage helpers
export function readStoredList<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredList<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}
