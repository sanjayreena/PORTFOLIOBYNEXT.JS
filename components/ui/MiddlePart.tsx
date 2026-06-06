import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { ProgressWithLabel } from "./ProgressWithLabel";
const MiddlePart = () => {
  return (
    <div className="container mx-auto md:min-h-[80vh] flex flex-col h-screen md:flex-row">
      {/* Left */}
      <div className="w-full md:w-[40%] bg-white min-h-[50vh]  flex items-center justify-center relative">
        <img
          src="/products/man1.avif"
          alt="Landing Image"
          width={400}
          height={200}
          className="absolute inset-0 m-auto h-[80%] object-cover bg-rose-300 rounded-full"
        />
      </div>

      {/* Right */}
      <div className="w-full md:w-[60%] bg-white min-h-[50vh]  n">
        <div className="text-white p-8 flex flex-col items-start justify-center h-full">
          <h2 className="text-xl font-bold mb-4 text-indigo-400">About Me</h2>
          <p className="text-3xl mb-2 text-black">Better design</p>
          <p className="text-3xl mb-2 text-black">Better Experience</p>
          <p className="text-md text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <ProgressWithLabel />
          <Field className="w-full max-w-sm mt-5">
            <FieldLabel htmlFor="progress-upload">
              <span className="text-black">TAILWIND CSS</span>
              <span className="ml-auto text-black">90%</span>
            </FieldLabel>
            <Progress value={90} id="progress-upload" />
          </Field>
           <Field className="w-full max-w-sm mt-5">
            <FieldLabel htmlFor="progress-upload">
              <span className="text-black">Next.js</span>
              <span className="ml-auto text-black">100%</span>
            </FieldLabel>
            <Progress value={100} id="progress-upload" />
          </Field>
 
        </div>
      </div>
    </div>
  );
};

export default MiddlePart;
