import { z } from "zod";

import type { OnboardingData } from "@/types/onboarding";

const requiredText = z.string().trim().min(1);

const ownerSchema = z.object({
  id: requiredText,
  name: requiredText,
  email: z.string().trim().email(),
  joinedDate: z.string().trim(),
  accountManager: requiredText,
});

const stepDefinitionSchema = z.object({
  id: requiredText,
  label: requiredText,
  order: z.number().int().nonnegative(),
});

const propertyStepSchema = z.object({
  id: requiredText,
  status: z
    .string()
    .trim()
    .transform((status) => status || "not_started")
    .catch("not_started"),
  note: z
    .string()
    .trim()
    .optional()
    .transform((note) => note || undefined),
});

const propertySchema = z.object({
  id: requiredText,
  name: requiredText,
  location: requiredText,
  bedrooms: z.number().int().nonnegative(),
  image: z
    .union([z.literal(""), z.string().trim().url()])
    .default("")
    .catch(""),
  targetGoLiveDate: z.string().trim().default(""),
  steps: z.array(propertyStepSchema).default([]).catch([]),
});

const onboardingDataSchema = z
  .object({
    owner: ownerSchema,
    onboardingStepDefinitions: z.array(stepDefinitionSchema),
    statusLegend: z.record(z.string(), z.string()).default({}),
    properties: z.array(propertySchema),
  })
  .superRefine((data, context) => {
    const definitionIds = new Set<string>();
    data.onboardingStepDefinitions.forEach((definition, index) => {
      if (definitionIds.has(definition.id)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate onboarding step id: ${definition.id}`,
          path: ["onboardingStepDefinitions", index, "id"],
        });
      }
      definitionIds.add(definition.id);
    });

    const propertyIds = new Set<string>();
    data.properties.forEach((property, index) => {
      if (propertyIds.has(property.id)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate property id: ${property.id}`,
          path: ["properties", index, "id"],
        });
      }
      propertyIds.add(property.id);
    });
  });

export class OnboardingDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OnboardingDataError";
  }
}

export function parseOnboardingData(value: unknown): OnboardingData {
  const result = onboardingDataSchema.safeParse(value);

  if (!result.success) {
    const issues = result.error.issues
      .slice(0, 5)
      .map((issue) => `${issue.path.join(".") || "data"}: ${issue.message}`)
      .join("; ");

    throw new OnboardingDataError(`Invalid onboarding data. ${issues}`);
  }

  return result.data;
}
