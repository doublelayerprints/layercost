import { z } from 'zod'
import { MATERIAL_FAMILIES } from '@/domain/types'
import { HEX_COLOR_PATTERN } from '@/lib/color'
import { StorageError } from './errors'
import type { AppData } from './storage'

const integer = z.number().int()
const nonNegativeInteger = integer.nonnegative()
const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
const timestampString = z.string().min(1)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export const discountRuleSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('percent'),
    valueBp: nonNegativeInteger,
  }),
  z.object({
    mode: z.literal('amount'),
    amount: nonNegativeInteger,
  }),
])

const powerProfileSchema = z.object({
  avgWatts: nonNegativeInteger,
  source: z.enum(['measured', 'estimated', 'vendor']),
  note: z.string().optional(),
})

const powerProfilesSchema = z.object(
  Object.fromEntries(MATERIAL_FAMILIES.map((family) => [family, powerProfileSchema.optional()])),
)

export const printerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  model: z.string().min(1),
  purchasePrice: nonNegativeInteger,
  residualValueBp: nonNegativeInteger,
  expectedLifeHours: integer.positive(),
  maintenancePerHour: nonNegativeInteger,
  startupMinutes: nonNegativeInteger,
  multicolor: z.boolean(),
  buildVolumeMm: z.tuple([nonNegativeInteger, nonNegativeInteger, nonNegativeInteger]),
  ratedPowerW: nonNegativeInteger,
  powerProfiles: powerProfilesSchema.default({}),
  defaultAvgWatts: nonNegativeInteger,
  energyTariffId: z.string().optional(),
  notes: z.string().optional(),
  archived: z.boolean(),
})

export const materialSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  family: z.enum(MATERIAL_FAMILIES),
  pricePerKg: nonNegativeInteger,
  spoolNetWeightG: integer.positive(),
  supplier: z.string().optional(),
  color: z.string().optional(),
  failureRateBp: nonNegativeInteger.optional(),
  notes: z.string().optional(),
  archived: z.boolean(),
})

export const tariffSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  pricePerKWh: nonNegativeInteger,
  effectiveFrom: dateString,
  notes: z.string().optional(),
})

export const extraSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  amount: nonNegativeInteger,
  unit: z.enum(['perUnit', 'perJob']),
  category: z.string().optional(),
  archived: z.boolean(),
})

export const settingsSchema = z.object({
  currency: z.literal('EUR'),
  locale: z.literal('it-IT'),
  tariffs: z.array(tariffSchema),
  laborRatePerHour: nonNegativeInteger,
  failureRateBp: nonNegativeInteger,
  timeOverheadBp: nonNegativeInteger,
  pricingMode: z.enum(['markup', 'margin']),
  markupBp: nonNegativeInteger,
  marginBp: nonNegativeInteger,
  roundingStep: nonNegativeInteger,
  roundingMode: z.enum(['up', 'nearest', 'down']),
  vatMode: z.enum(['none', 'excluded', 'included']),
  vatRateBp: nonNegativeInteger,
  allocationMode: z.enum(['proportional', 'equalPerUnit']),
  onboardingComplete: z.boolean(),
})

export const configSchema = z.object({
  settings: settingsSchema,
  printers: z.array(printerSchema),
  materials: z.array(materialSchema),
  extras: z.array(extraSchema),
})

export const materialUsageSchema = z.object({
  materialId: z.string().min(1),
  grams: nonNegativeInteger,
})

export const lineOverridesSchema = z.object({
  powerOverrideW: nonNegativeInteger.optional(),
  energyOverrideWh: nonNegativeInteger.optional(),
  failureRateBp: nonNegativeInteger.optional(),
})

export const printLineSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  printerId: z.string().min(1),
  timeSeconds: nonNegativeInteger,
  materials: z.array(materialUsageSchema),
  quantity: integer.positive(),
  finishingSecondsPerUnit: nonNegativeInteger,
  extraIds: z.array(z.string()),
  extraQuantities: z.record(z.string(), integer.positive()).optional(),
  overrides: lineOverridesSchema,
  discount: discountRuleSchema.optional(),
  color: z.string().regex(HEX_COLOR_PATTERN).optional(),
  notes: z.string().optional(),
})

export const jobCostsSchema = z.object({
  setupSeconds: nonNegativeInteger,
  designSeconds: nonNegativeInteger,
  extraIds: z.array(z.string()),
  notes: z.string().optional(),
})

const pricingBodySchema = z.object({
  mode: z.enum(['markup', 'margin']),
  markupBp: nonNegativeInteger,
  marginBp: nonNegativeInteger,
  roundingStep: nonNegativeInteger,
  roundingMode: z.enum(['up', 'nearest', 'down']),
  discount: discountRuleSchema.optional(),
  vatMode: z.enum(['none', 'excluded', 'included']),
  vatRateBp: nonNegativeInteger,
})

/** Accepts the pre-v4 `discountBp` field and normalizes it to a percent rule. */
export const quotePricingSchema = z.preprocess((value) => {
  if (!isRecord(value) || 'discount' in value || !('discountBp' in value)) return value
  const { discountBp, ...rest } = value
  if (typeof discountBp !== 'number') return value
  if (discountBp === 0) return rest
  return {
    ...rest,
    discount: { mode: 'percent', valueBp: discountBp },
  }
}, pricingBodySchema)

export const snapshotSchema = z.object({
  config: configSchema,
  capturedAt: timestampString,
  engineVersion: z.string().min(1),
})

export const quoteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  quoteDate: dateString,
  customer: z.string().optional(),
  locale: z.enum(['it', 'en']),
  status: z.enum(['draft', 'saved', 'sent', 'completed']),
  lines: z.array(printLineSchema),
  job: jobCostsSchema,
  pricing: quotePricingSchema,
  snapshot: snapshotSchema.optional(),
  result: z.unknown().optional(),
  engineVersion: z.string().optional(),
  createdAt: timestampString,
  updatedAt: timestampString,
  archived: z.boolean().optional(),
  createdBy: z.string().optional(),
  updatedBy: z.string().optional(),
})

export const appDataSchema = z.object({
  schemaVersion: z.literal(4),
  config: configSchema,
  quotes: z.array(quoteSchema),
  draft: quoteSchema,
})

/**
 * Customer-safe line result inside a share link (audit finding 2). Only the
 * fields the customer view renders: costs, margins and tariff labels stay out.
 */
export const sharedLineResultSchema = z.object({
  lineId: z.string().min(1),
  name: z.string().min(1),
  printerName: z.string(),
  quantity: integer.positive(),
  effectiveSeconds: nonNegativeInteger,
  priceCents: nonNegativeInteger,
  discount: nonNegativeInteger,
  materialDetails: z.array(z.object({ name: z.string(), grams: nonNegativeInteger })),
})

export const sharedQuoteResultSchema = z.object({
  lines: z.array(sharedLineResultSchema),
  discount: nonNegativeInteger,
  netPriceCents: nonNegativeInteger,
  vatCents: nonNegativeInteger,
  grossPriceCents: nonNegativeInteger,
})

/**
 * Shape of a shared document: the economic snapshot and the audit metadata are
 * absent by construction. Old links (schema v2/v4) carry the full quote and are
 * still accepted so they never break.
 */
export const sharedQuoteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  quoteDate: dateString,
  customer: z.string().optional(),
  locale: z.enum(['it', 'en']),
  lines: z.array(printLineSchema),
  job: jobCostsSchema,
  pricing: quotePricingSchema,
  result: sharedQuoteResultSchema.optional(),
})

export const exportEnvelopeSchema = z.object({
  app: z.string(),
  schemaVersion: z.number().int(),
  exportedAt: timestampString,
  data: appDataSchema,
})

export type ParsedAppData = z.infer<typeof appDataSchema>

export function parseAppData(raw: unknown): AppData {
  const maybeEnvelope = exportEnvelopeSchema.safeParse(raw)
  if (maybeEnvelope.success) {
    if (maybeEnvelope.data.app !== 'LayerCost' && maybeEnvelope.data.app !== '3dCosts') {
      throw new StorageError('invalidData', 'Il file non è un backup di LayerCost.')
    }
    return maybeEnvelope.data.data as unknown as AppData
  }

  const direct = appDataSchema.safeParse(raw)
  if (direct.success) {
    return direct.data as unknown as AppData
  }

  const schemaVersion =
    typeof raw === 'object' && raw !== null && 'schemaVersion' in raw
      ? (raw as { schemaVersion?: unknown }).schemaVersion
      : undefined
  if (typeof schemaVersion === 'number' && schemaVersion > 4) {
    throw new StorageError(
      'futureBackup',
      'Il backup è stato creato con una versione più recente di LayerCost.',
    )
  }

  throw new StorageError('invalidBackup', 'Il file di backup non è valido o è incompleto.')
}
