import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";

export function ProgressWithLabel() {
  return (
    <Field className="w-full max-w-sm mt-5">
      <FieldLabel htmlFor="progress-upload">
        <span className="text-black">HTML</span>
        <span className="ml-auto text-black">66%</span>
      </FieldLabel>
      <Progress value={66} id="progress-upload" />
    </Field>
    
  );
}
