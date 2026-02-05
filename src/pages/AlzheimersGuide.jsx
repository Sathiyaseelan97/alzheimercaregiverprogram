import { alzheimerArticles } from "../data/alzheimerArticles";

const AlzheimersGuide = () => {
  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 sm:px-6 lg:px-10 bg-slate-100 text-slate-800">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 sm:text-3xl">
          Understanding Alzheimer’s Disease
        </h2>
        <p className="max-w-3xl mt-2 text-slate-600">
          Learn about Alzheimer’s disease, its stages, symptoms, and how
          caregivers can provide better support.
        </p>
      </div>

      {/* What is Alzheimer’s */}
      <div className="p-6 mb-6 shadow-sm rounded-xl bg-sky-50">
        <h3 className="mb-3 text-lg font-semibold text-sky-700">
          What is Alzheimer’s Disease?
        </h3>
        <p className="leading-relaxed text-sky-800">
          Alzheimer’s disease is a progressive neurological disorder that
          affects memory, thinking, behavior, and the ability to perform
          everyday activities. It is the most common cause of dementia and
          usually worsens over time.
        </p>
      </div>

      {/* Symptoms */}
      <div className="p-6 mb-6 shadow-sm rounded-xl bg-indigo-50">
        <h3 className="mb-3 text-lg font-semibold text-indigo-700">
          Common Symptoms
        </h3>
        <ul className="space-y-2 text-indigo-800 list-disc list-inside">
          <li>Memory loss that disrupts daily life</li>
          <li>Difficulty in planning or problem-solving</li>
          <li>Confusion with time or place</li>
          <li>Changes in mood, personality, or behavior</li>
          <li>Difficulty speaking or understanding language</li>
        </ul>
      </div>

      {/* Stages */}
      <div className="p-6 mb-6 shadow-sm rounded-xl bg-teal-50">
        <h3 className="mb-4 text-lg font-semibold text-teal-700">
          Stages of Alzheimer’s
        </h3>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="p-4 bg-teal-100 rounded-lg">
            <h4 className="font-semibold text-teal-800">Early Stage</h4>
            <p className="mt-1 text-sm text-teal-700">
              Mild memory loss, difficulty finding words, and forgetting recent
              events.
            </p>
          </div>

          <div className="p-4 bg-teal-100 rounded-lg">
            <h4 className="font-semibold text-teal-800">Middle Stage</h4>
            <p className="mt-1 text-sm text-teal-700">
              Increased confusion, behavioral changes, difficulty with daily
              tasks.
            </p>
          </div>

          <div className="p-4 bg-teal-100 rounded-lg">
            <h4 className="font-semibold text-teal-800">Late Stage</h4>
            <p className="mt-1 text-sm text-teal-700">
              Severe memory loss, loss of communication skills, full-time care
              required.
            </p>
          </div>
        </div>
      </div>

      {/* Caregiver Tips */}
      <div className="p-6 mb-6 shadow-sm rounded-xl bg-emerald-50">
        <h3 className="mb-3 text-lg font-semibold text-emerald-700">
          Tips for Caregivers
        </h3>
        <ul className="space-y-2 list-disc list-inside text-emerald-800">
          <li>Maintain a consistent daily routine</li>
          <li>Communicate calmly and clearly</li>
          <li>Ensure a safe living environment</li>
          <li>Take breaks and care for your own mental health</li>
        </ul>
      </div>
      {/* Articles Section */}
      <div className="p-6 mb-8 shadow-sm rounded-xl bg-indigo-50">
        <h3 className="mb-4 text-lg font-semibold text-indigo-700">
          Alzheimer’s Articles
        </h3>

        <div className="space-y-6">
          {alzheimerArticles.map((article) => (
            <div key={article.id} className="p-5 bg-indigo-100 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-base font-semibold text-indigo-800">
                  {article.title}
                </h4>
                <span className="text-xs text-indigo-600">
                  {article.readTime}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-indigo-700 whitespace-pre-line">
                {article.content}
              </p>

              <button className="mt-3 text-sm font-medium text-indigo-700 underline bg-transparent hover:text-indigo-900">
                Read more
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube Tutorials */}
      <div className="p-6 mb-8 shadow-sm rounded-xl bg-blue-50">
        <h3 className="mb-4 text-lg font-semibold text-blue-700">
          Helpful Video Tutorials
        </h3>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Video 1 */}
          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/9QzPdEAifU8?si=G56JjBfu9KceWTD1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video 2 */}
          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/dMFxI6_Sha4?si=-gFvZE-8_N8DQUC9"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video 3 */}
          <div className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/t4hOVdKnPIs?si=Pjn3tz75I0GWv2oP"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="p-6 rounded-xl bg-slate-200">
        <p className="text-sm text-slate-700">
          📘 This information is for educational purposes only and should not
          replace professional medical advice.
        </p>
      </div>
    </div>
  );
};

export default AlzheimersGuide;
