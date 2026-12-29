import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';


const MAX_FILE_SIZE = 5 * 1024 * 1024;

const SUGGESTED_QUESTIONS = [
  {
    value: 'background',
    label: "Give me a one-paragraph summary of Dan's background",
    prompt: "Give me a one-paragraph summary of Dan's professional background."
  },
  {
    value: 'projects',
    label: "Give me a one-paragraph summary of Dan's projects",
    prompt: "Give me a one-paragraph summary of Dan's major technical projects."
  },
  {
    value: 'research',
    label: "Give me a one-paragraph summary of Dan's research",
    prompt: "Give me a one-paragraph summary of Dan's research contributions."
  },
  {
    value: 'job_fit',
    label: 'Tell me why Dan is a good fit for this job',
    prompt:
      "Based on the attached job description and Dan's documented experience, explain why Dan is a good fit for this job. Identify relevant qualifications and acknowledge any requirements that are not supported by his portfolio."
  }
];

export default function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm Dan's AI assistant. Ask me about his projects, research, experience, or technical background."
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentType, setDocumentType] = useState('reference');
  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [fileError, setFileError] = useState('');

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    setFileError('');

    if (!file) return;

    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!['pdf', 'docx', 'txt'].includes(extension)) {
      setFileError('Please upload a PDF, DOCX, or TXT file.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError('The file must be smaller than 5 MB.');
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
    setDocumentType('reference');
    setSelectedQuestion('');
    e.target.value = '';
  };

  const removeFile = () => {
    setSelectedFile(null);
    setDocumentType('reference');
    setFileError('');

    if (selectedQuestion === 'job_fit') {
      setSelectedQuestion('');
      setInput('');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSuggestedQuestion = (e) => {
    const value = e.target.value;
    setSelectedQuestion(value);

    if (!value) return;

    const selected = SUGGESTED_QUESTIONS.find(
      (question) => question.value === value
    );

    if (selected) {
      setInput(selected.prompt);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const question = input.trim();
    const fileForRequest = selectedFile;
    const typeForRequest = documentType;

    const history = messages.map((message) => ({
      role: message.role,
      content: message.content
    }));

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: question }
    ]);

    setInput('');
    setSelectedQuestion('');
    setLoading(true);
    setFileError('');

    try {
      const formData = new FormData();

      formData.append('message', question);
      formData.append('history', JSON.stringify(history));

      if (fileForRequest) {
        formData.append('file', fileForRequest);
        formData.append('document_type', typeForRequest);
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL || ''}/api/chat`,
        {
          method: 'POST',
          body: formData
        }
      );

      if (!response.ok) {
        throw new Error('Unable to get a response.');
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.answer
        }
      ]);

      // Attachment is only used for this request.
      setSelectedFile(null);
      setDocumentType('reference');

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Sorry, I could not connect right now. Please try again later.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const jobDescriptionAvailable =
    selectedFile !== null && documentType === 'job_description';

  return (
    <div className="fixed bottom-6 right-6 z-50">

      {/* Chat window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[calc(100vw-3rem)] max-w-[380px] h-[550px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">

          {/* Header */}
          <div className="bg-[#202c3c] text-white px-5 py-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-base">
                Portfolio Assistant
              </h3>

              <p className="text-xs text-gray-300 mt-1">
                Ask me anything about Dan
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white text-xl hover:text-gray-300"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
    message.role === 'user'
      ? 'bg-[#202c3c] text-white rounded-br-sm'
      : 'bg-white text-gray-700 border border-gray-200 rounded-bl-sm'
  }`}
>
  {message.role === 'assistant' ? (
    <div className="prose prose-sm max-w-none">
      <ReactMarkdown>
        {message.content}
      </ReactMarkdown>
    </div>
  ) : (
    <span className="whitespace-pre-wrap">
      {message.content}
    </span>
  )}
</div>
              </div>
            ))}

            {loading && (
              <div className="text-sm text-gray-400">
                Assistant is thinking...
              </div>
            )}
          </div>

          {/* Controls and Input */}
          <div className="border-t border-gray-200 bg-white p-3 space-y-3">

            {/* Suggested questions */}
            <div>
              <label
                htmlFor="suggested-question"
                className="block text-xs font-medium text-slate-500 mb-1"
              >
                Suggested Questions
              </label>

              <select
                id="suggested-question"
                value={selectedQuestion}
                onChange={handleSuggestedQuestion}
                disabled={loading}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#202c3c]"
              >
                <option value="">
                  Select a question...
                </option>

                {SUGGESTED_QUESTIONS.map((question) => (
                  <option
                    key={question.value}
                    value={question.value}
                    disabled={
                      question.value === 'job_fit' &&
                      !jobDescriptionAvailable
                    }
                  >
                    {question.label}
                  </option>
                ))}
              </select>
            </div>

            {/* File attachment */}
            <div className="space-y-2">

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg text-[#202c3c] hover:bg-gray-100 disabled:opacity-50"
                  aria-label="Attach document"
                >
                  📎 Attach
                </button>

                <span className="text-xs text-slate-500">
                  PDF, DOCX, TXT · Max 5 MB
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {/* Selected file */}
              {selectedFile && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-gray-700 truncate">
                      📄 {selectedFile.name}
                    </span>

                    <button
                      type="button"
                      onClick={removeFile}
                      disabled={loading}
                      className="text-gray-500 hover:text-red-600 text-sm"
                      aria-label="Remove attachment"
                    >
                      ×
                    </button>
                  </div>

                  <select
                    value={documentType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      setDocumentType(nextType);

                      if (
                        nextType !== 'job_description' &&
                        selectedQuestion === 'job_fit'
                      ) {
                        setSelectedQuestion('');
                        setInput('');
                      }
                    }}
                    disabled={loading}
                    aria-label="Document type"
                    className="w-full px-2 py-2 text-xs border border-gray-300 rounded-lg bg-white text-gray-700"
                  >
                    <option value="reference">
                      Reference document
                    </option>

                    <option value="job_description">
                      Job description
                    </option>
                  </select>
                </div>
              )}

              {fileError && (
                <p className="text-xs text-red-600" role="alert">
                  {fileError}
                </p>
              )}
            </div>

            {/* Message input */}
            <form
              onSubmit={sendMessage}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setSelectedQuestion('');
                }}
                placeholder="Ask a question..."
                disabled={loading}
                className="flex-1 min-w-0 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#202c3c]"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-[#202c3c] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#35465c] disabled:opacity-50"
              >
                Send
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Floating question mark button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
        className="w-14 h-14 rounded-full bg-[#202c3c] text-white text-2xl font-semibold shadow-xl hover:bg-[#35465c] hover:scale-105 transition-all flex items-center justify-center"
      >
        {isOpen ? '×' : '?'}
      </button>

    </div>
  );
}