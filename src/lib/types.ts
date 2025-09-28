import { z } from "zod";

export const AuraFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  birthdate: z.date({ required_error: "A birthdate is required." }),
  location: z.string().min(2, { message: "Location must be at least 2 characters." }),
  emotionalState: z.string().min(3, { message: "Please describe your emotional state." }),
});

export type AuraFormData = z.infer<typeof AuraFormSchema>;

export type AuraResultData = AuraFormData & {
  auraDescription: string;
  dominantColor: string;
  perceivedQualities: string;
  recommendations: string;
  timestamp: Date;
};
