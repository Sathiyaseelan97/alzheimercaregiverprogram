import { Faqs } from "../data/faq";
import FaqItem from "../components/FaqItem";
const SupportForum = () => {
  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 sm:px-6 lg:px-10 bg-stone-100">
      {/* Page Title */}
      <h2 className="mb-6 text-xl font-semibold text-blue-700 sm:text-2xl lg:text-3xl">
        Caregiver Support Forum
      </h2>

      <p className="max-w-3xl mb-8 text-stone-700">
        Connect with other caregivers, ask questions, and share experiences.
        You’re not alone in this journey.
      </p>

      {/* Forum Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Question 1 */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-2 text-lg font-semibold text-blue-700">
            How do you manage night wandering?
          </h3>
          <p className="text-sm text-stone-700 sm:text-base">
            Share strategies to prevent wandering at night and ensure patient
            safety.
          </p>
          <button className="mt-3 text-sm font-medium text-blue-500 bg-transparent hover:underline">
            View discussions →
          </button>
        </div>

        {/* Question 2 */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-2 text-lg font-semibold text-blue-700">
            What helps during sudden mood changes?
          </h3>
          <p className="text-sm text-stone-700 sm:text-base">
            Discuss ways to calm agitation, anxiety, or confusion in patients.
          </p>
          <button className="mt-3 text-sm font-medium text-blue-500 bg-transparent hover:underline">
            Join conversation →
          </button>
        </div>

        {/* Question 3 */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-2 text-lg font-semibold text-blue-700">
            How do you handle medication resistance?
          </h3>
          <p className="text-sm text-stone-700 sm:text-base">
            Tips for encouraging patients to take medication without stress.
          </p>
          <button className="mt-3 text-sm font-medium text-blue-500 bg-transparent hover:underline">
            Read tips →
          </button>
        </div>

        {/* Question 4 */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-2 text-lg font-semibold text-blue-700">
            How do you care for yourself as a caregiver?
          </h3>
          <p className="text-sm text-stone-700 sm:text-base">
            Share self-care practices that help you stay mentally and physically
            healthy.
          </p>
          <button className="mt-3 text-sm font-medium text-blue-500 bg-transparent hover:underline">
            Share experience →
          </button>
        </div>

        {/* Question 5 */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl md:col-span-2 xl:col-span-1">
          <h3 className="mb-2 text-lg font-semibold text-blue-700">
            What signs indicate disease progression?
          </h3>
          <p className="text-sm text-stone-700 sm:text-base">
            Discuss early warning signs and when to consult a doctor.
          </p>
          <button className="mt-3 text-sm font-medium text-blue-500 bg-transparent hover:underline">
            See insights →
          </button>
        </div>

        {/* Encouragement Card */}
        <div className="p-5 shadow-sm bg-emerald-100 rounded-xl md:col-span-2 xl:col-span-2">
          <h3 className="mb-2 text-lg font-semibold text-blue-500">
            💚 A Message for Caregivers
          </h3>
          <p className="text-stone-700">
            Caring for someone with Alzheimer’s is challenging. Sharing your
            story can help others—and yourself—feel supported.
          </p>
        </div>
      </div>
      {/* FAQ Section */}
      <div className="p-6 mt-12 shadow-sm rounded-xl bg-stone-200">
        <h3 className="mb-4 text-xl font-semibold text-blue-700">
          Frequently Asked Questions
        </h3>

        <p className="max-w-3xl mb-6 text-stone-700">
          Quick answers to common questions caregivers often have.
        </p>

        <div className="space-y-5">
          {Faqs.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupportForum;
