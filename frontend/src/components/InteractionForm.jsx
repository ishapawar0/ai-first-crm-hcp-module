import { useSelector } from "react-redux";

function InteractionForm() {
  const interactionData = useSelector((state) => state.interaction);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-gray-900">
        Log HCP Interaction
      </h2>

      <div className="border rounded-xl bg-white p-5 shadow-sm">

        <h3 className="font-semibold text-gray-700 mb-5">
          Interaction Details
        </h3>

        {/* HCP + Type */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              HCP Name
            </label>

            <input
              value={interactionData.hcpName || ""}
              placeholder="Search or select HCP..."
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Interaction Type
            </label>

            <select
              value={interactionData.interactionType || "Meeting"}
              disabled
              className="w-full border rounded-lg p-3 bg-gray-50"
            >
              <option>Meeting</option>
              <option>Call</option>
              <option>Email</option>
            </select>
          </div>
        </div>

        {/* Date Time */}

        <div className="grid grid-cols-2 gap-4 mb-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Date
            </label>

            <input
              value={interactionData.date || ""}
              placeholder="DD-MM-YYYY"
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Time
            </label>

            <input
              value={interactionData.time || ""}
              placeholder="HH:MM"
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-50"
            />
          </div>

        </div>

        {/* Attendees */}

        <div className="mb-4">

          <label className="block text-sm font-medium mb-2">
            Attendees
          </label>

          <input
            value={interactionData.attendees || ""}
            placeholder="Enter names or search..."
            readOnly
            className="w-full border rounded-lg p-3 bg-gray-50"
          />

        </div>

        {/* Topics */}

        <div className="mb-3">

          <label className="block text-sm font-medium mb-2">
            Topics Discussed
          </label>

          <textarea
            rows={4}
            value={interactionData.topicsDiscussed || ""}
            placeholder="Enter key discussion points..."
            readOnly
            className="w-full border rounded-lg p-3 bg-gray-50 resize-none"
          />

        </div>

        {/* Fake Button */}

        <button
          disabled
          className="mb-5 bg-gray-100 border rounded-lg px-4 py-2 text-sm text-gray-600"
        >
          🎤 Summarize from Voice Note (Requires Consent)
        </button>

        {/* Materials */}

        <h4 className="font-semibold mb-3">
          Materials Shared / Samples Distributed
        </h4>

        <div className="border rounded-lg p-4 mb-3">

          <div className="flex justify-between mb-2">

            <span className="font-medium">
              Materials Shared
            </span>

            <button
              disabled
              className="border rounded px-3 py-1 text-sm bg-gray-50"
            >
              Search/Add
            </button>

          </div>

          <input
            value={interactionData.materialsShared || ""}
            placeholder="No materials added."
            readOnly
            className="w-full bg-gray-50 border rounded p-2"
          />

        </div>

        <div className="border rounded-lg p-4 mb-5">

          <div className="flex justify-between mb-2">

            <span className="font-medium">
              Samples Distributed
            </span>

            <button
              disabled
              className="border rounded px-3 py-1 text-sm bg-gray-50"
            >
              Add Sample
            </button>

          </div>

          <input
            value={interactionData.samplesDistributed || ""}
            placeholder="No samples added."
            readOnly
            className="w-full bg-gray-50 border rounded p-2"
          />

        </div>

        {/* Sentiment */}

        <label className="block font-medium mb-2">
          Observed/Inferred HCP Sentiment
        </label>

        <div className="flex gap-8 mb-5">

          <label>
            <input
              type="radio"
              checked={interactionData.sentiment?.toLowerCase() === "positive"}
              readOnly
            />
            <span className="ml-2">Positive</span>
          </label>

          <label>
            <input
              type="radio"
              checked={interactionData.sentiment?.toLowerCase() === "neutral"}
              readOnly
            />
            <span className="ml-2">Neutral</span>
          </label>

          <label>
            <input
              type="radio"
              checked={interactionData.sentiment?.toLowerCase() === "negative"}
              readOnly
            />
            <span className="ml-2">Negative</span>
          </label>

        </div>

        {/* Outcomes */}

        <div className="mb-4">

          <label className="block text-sm font-medium mb-2">
            Outcomes
          </label>

          <textarea
            rows={3}
            value={interactionData.outcomes || ""}
            placeholder="Key outcomes or agreements..."
            readOnly
            className="w-full border rounded-lg p-3 bg-gray-50 resize-none"
          />

        </div>

        {/* Follow-up */}

        <div className="mb-4">

          <label className="block text-sm font-medium mb-2">
            Follow-up Actions
          </label>

          <textarea
            rows={3}
            value={interactionData.followUpAction || ""}
            placeholder="Enter next steps or tasks..."
            readOnly
            className="w-full border rounded-lg p-3 bg-gray-50 resize-none"
          />

        </div>

        {/* Suggestions */}

        <div className="text-sm">

          <p className="font-medium mb-2">
            AI Suggested Follow-ups
          </p>

          <p className="text-blue-600">
            + Schedule follow-up meeting in 2 weeks
          </p>

          <p className="text-blue-600">
            + Send Product PDF
          </p>

          <p className="text-blue-600">
            + Invite HCP to advisory session
          </p>

        </div>

      </div>
    </div>
  );
}

export default InteractionForm;