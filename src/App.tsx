import React, { useState, useEffect } from 'react';
import { Clock, FileText, BarChart3, PenTool, CheckCircle, AlertCircle, BookOpen } from 'lucide-react';

interface TimerProps {
  duration: number;
  onTimeUp: () => void;
  isActive: boolean;
}

const Timer: React.FC<TimerProps> = ({ duration, onTimeUp, isActive }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isLowTime = timeLeft <= 300; // 5 minutes

  return (
    <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${isLowTime ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
      <Clock className="w-5 h-5" />
      <span className="font-mono text-lg font-semibold">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

interface WordCounterProps {
  text: string;
  minimum: number;
}

const WordCounter: React.FC<WordCounterProps> = ({ text, minimum }) => {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const isMinimumMet = wordCount >= minimum;

  return (
    <div className={`flex items-center space-x-2 px-3 py-1 rounded-md text-sm ${isMinimumMet ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
      <FileText className="w-4 h-4" />
      <span>
        {wordCount} / {minimum} words {isMinimumMet && <CheckCircle className="w-4 h-4 inline ml-1" />}
      </span>
    </div>
  );
};

const BandDescriptor: React.FC<{ band: number; criteria: any }> = ({ band, criteria }) => (
  <tr className={band >= 7 ? 'bg-green-50' : band >= 6 ? 'bg-yellow-50' : 'bg-red-50'}>
    <td className="px-4 py-3 font-semibold text-center">{band}</td>
    <td className="px-4 py-3 text-sm">{criteria.taskAchievement}</td>
    <td className="px-4 py-3 text-sm">{criteria.coherence}</td>
    <td className="px-4 py-3 text-sm">{criteria.lexical}</td>
    <td className="px-4 py-3 text-sm">{criteria.grammatical}</td>
  </tr>
);

function App() {
  const [currentSection, setCurrentSection] = useState<'overview' | 'task1' | 'task2' | 'rubric' | 'practice' | 'submission'>('overview');
  const [task1Answer, setTask1Answer] = useState('');
  const [task2Answer, setTask2Answer] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [currentTimer, setCurrentTimer] = useState(1200); // 20 minutes
  const [agreedToIntegrity, setAgreedToIntegrity] = useState(false);
  const [showSampleAnswers, setShowSampleAnswers] = useState(false);

  const bandDescriptors = {
    9: {
      taskAchievement: "Fully addresses all parts of task with well-developed response",
      coherence: "Information and ideas logically sequenced with effective cohesive devices",
      lexical: "Wide range of vocabulary used with precision and flexibility",
      grammatical: "Wide range of structures with full flexibility and accuracy"
    },
    8: {
      taskAchievement: "Sufficiently addresses all parts with well-developed response",
      coherence: "Information and ideas clearly sequenced with effective cohesion",
      lexical: "Wide range of vocabulary used fluently and flexibly",
      grammatical: "Wide range of structures with majority accuracy"
    },
    7: {
      taskAchievement: "Addresses all parts with clear position and relevant ideas",
      coherence: "Information and ideas clearly organized with clear progression",
      lexical: "Good range of vocabulary with some flexibility and precision",
      grammatical: "Good range of complex structures with good control"
    },
    6: {
      taskAchievement: "Addresses all parts with relevant position and ideas",
      coherence: "Information and ideas coherently arranged with clear progression",
      lexical: "Adequate range of vocabulary with some inaccuracy",
      grammatical: "Mix of simple and complex structures with some errors"
    },
    5: {
      taskAchievement: "Partially addresses task with limited development of ideas",
      coherence: "Information with some organization but may lack clear progression",
      lexical: "Limited range of vocabulary with noticeable errors",
      grammatical: "Limited range of structures with frequent errors"
    }
  };

  const task1Prompts = [
    {
      title: "Internet Access by Country",
      description: "The chart below shows the percentage of households in four countries (UK, USA, Japan, and South Korea) that had internet access between 2000 and 2020.",
      details: "UK: 2000 (30%), 2005 (55%), 2010 (75%), 2015 (88%), 2020 (95%). USA: 2000 (35%), 2005 (60%), 2010 (78%), 2015 (85%), 2020 (92%). Japan: 2000 (25%), 2005 (50%), 2010 (70%), 2015 (83%), 2020 (90%). South Korea: 2000 (40%), 2005 (65%), 2010 (85%), 2015 (92%), 2020 (98%)."
    },
    {
      title: "University Student Accommodation",
      description: "The pie chart shows how university students in the UK were accommodated in 2023.",
      details: "University halls: 35%, Private rented accommodation: 40%, Living with parents: 18%, Own property: 5%, Other: 2%."
    },
    {
      title: "Weekly Exercise Hours by Age Group",
      description: "The table below shows the average number of hours per week that people in different age groups spent exercising in 2023.",
      details: "18-25 years: 6.2 hours, 26-35 years: 4.8 hours, 36-45 years: 3.9 hours, 46-55 years: 4.1 hours, 56-65 years: 5.3 hours, 65+ years: 3.7 hours."
    }
  ];

  const task2Prompts = [
    "Some people believe that universities should focus on preparing students for specific careers. Others think that they should provide a broad education. Discuss both views and give your opinion.",
    "Many cities around the world are becoming increasingly car-dependent. What problems does this cause, and what solutions can you suggest?",
    "Some people think that governments should spend money on developing public transport systems rather than building more roads. To what extent do you agree or disagree?",
    "Social media has revolutionized the way people communicate. Do you think the advantages of social media outweigh the disadvantages?",
    "Some people believe that children should start learning a foreign language at a very early age. Others think it's better to wait until they are older. Discuss both views and give your opinion."
  ];

  const startTask1 = () => {
    setCurrentSection('task1');
    setTimerActive(true);
    setCurrentTimer(1200); // 20 minutes
  };

  const startTask2 = () => {
    setCurrentSection('task2');
    setTimerActive(true);
    setCurrentTimer(1200); // 20 minutes
  };

  const handleTimeUp = () => {
    setTimerActive(false);
    if (currentSection === 'task1') {
      alert('Time is up for Task 1! Moving to Task 2.');
      startTask2();
    } else if (currentSection === 'task2') {
      alert('Test completed! Time is up for Task 2.');
      setCurrentSection('submission');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <PenTool className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">English Writing Proficiency Test</h1>
                <p className="text-gray-600">IELTS-Style Assessment</p>
              </div>
            </div>
            {(currentSection === 'task1' || currentSection === 'task2') && (
              <Timer 
                duration={currentTimer} 
                onTimeUp={handleTimeUp} 
                isActive={timerActive} 
              />
            )}
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BookOpen },
              { id: 'task1', label: 'Task 1', icon: BarChart3 },
              { id: 'task2', label: 'Task 2', icon: FileText },
              { id: 'rubric', label: 'Scoring', icon: CheckCircle },
              { id: 'practice', label: 'Practice', icon: PenTool },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCurrentSection(id as any)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                  currentSection === id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentSection === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Test Overview</h2>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">Test Details</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span><strong>Total Duration:</strong> 40 minutes</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span><strong>Sections:</strong> 2 writing tasks</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span><strong>Target Level:</strong> Intermediate to Advanced (CEFR B2–C1)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span><strong>Purpose:</strong> IELTS preparation and assessment</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">Task Breakdown</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900">Task 1: Visual Description</h4>
                      <p className="text-blue-700 text-sm">20 minutes • 150 words minimum</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900">Task 2: Essay Writing</h4>
                      <p className="text-green-700 text-sm">20 minutes • 250 words minimum</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-6 h-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-orange-900 mb-2">Academic Integrity Statement</h3>
                    <p className="text-orange-800 mb-4">
                      By taking this test, you agree to complete it independently without assistance from others, 
                      reference materials, or AI writing tools. Your submission represents your own original work 
                      and language proficiency.
                    </p>
                    <label className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        checked={agreedToIntegrity}
                        onChange={(e) => setAgreedToIntegrity(e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <span className="text-orange-900">I agree to the academic integrity requirements</span>
                    </label>
                  </div>
                </div>
              </div>

              <button
                onClick={startTask1}
                disabled={!agreedToIntegrity}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
              >
                Start Test
              </button>
            </div>
          </div>
        )}

        {currentSection === 'task1' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Task 1: Visual Description</h2>
                <WordCounter text={task1Answer} minimum={150} />
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Instructions</h3>
                <p className="text-blue-800 mb-3">
                  You should spend about <strong>20 minutes</strong> on this task. Write at least <strong>150 words</strong>.
                </p>
                <p className="text-blue-800">
                  The chart below shows the percentage of households in four countries that had internet access between 2000 and 2020.
                </p>
                <p className="text-blue-800 font-medium mt-2">
                  Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
                </p>
              </div>

              <div className="bg-gray-50 border rounded-lg p-6 mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Internet Access by Country (2000-2020)</h4>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-6 gap-4 font-semibold text-gray-700 border-b pb-2">
                    <span>Country</span>
                    <span>2000</span>
                    <span>2005</span>
                    <span>2010</span>
                    <span>2015</span>
                    <span>2020</span>
                  </div>
                  <div className="grid grid-cols-6 gap-4 text-gray-600">
                    <span className="font-medium">UK</span>
                    <span>30%</span>
                    <span>55%</span>
                    <span>75%</span>
                    <span>88%</span>
                    <span>95%</span>
                  </div>
                  <div className="grid grid-cols-6 gap-4 text-gray-600">
                    <span className="font-medium">USA</span>
                    <span>35%</span>
                    <span>60%</span>
                    <span>78%</span>
                    <span>85%</span>
                    <span>92%</span>
                  </div>
                  <div className="grid grid-cols-6 gap-4 text-gray-600">
                    <span className="font-medium">Japan</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>70%</span>
                    <span>83%</span>
                    <span>90%</span>
                  </div>
                  <div className="grid grid-cols-6 gap-4 text-gray-600">
                    <span className="font-medium">South Korea</span>
                    <span>40%</span>
                    <span>65%</span>
                    <span>85%</span>
                    <span>92%</span>
                    <span>98%</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="task1-answer" className="block text-lg font-semibold text-gray-900 mb-3">
                  Your Response
                </label>
                <textarea
                  id="task1-answer"
                  value={task1Answer}
                  onChange={(e) => setTask1Answer(e.target.value)}
                  placeholder="Begin your description here..."
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <button
                onClick={startTask2}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Continue to Task 2
              </button>
            </div>
          </div>
        )}

        {currentSection === 'task2' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Task 2: Essay Writing</h2>
                <WordCounter text={task2Answer} minimum={250} />
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-6">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Instructions</h3>
                <p className="text-green-800 mb-3">
                  You should spend about <strong>20 minutes</strong> on this task. Write at least <strong>250 words</strong>.
                </p>
                <div className="bg-white p-4 rounded border">
                  <p className="text-gray-800 font-medium">
                    {task2Prompts[0]}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="task2-answer" className="block text-lg font-semibold text-gray-900 mb-3">
                  Your Essay
                </label>
                <textarea
                  id="task2-answer"
                  value={task2Answer}
                  onChange={(e) => setTask2Answer(e.target.value)}
                  placeholder="Write your essay here..."
                  className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <button
                onClick={() => setCurrentSection('submission')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Submit Test
              </button>
            </div>
          </div>
        )}

        {currentSection === 'rubric' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Scoring Rubric</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Band</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Task Achievement</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Coherence & Cohesion</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Lexical Resource</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Grammatical Range</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(bandDescriptors).reverse().map(([band, criteria]) => (
                    <BandDescriptor key={band} band={parseInt(band)} criteria={criteria} />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Scoring Guidelines</h3>
              <ul className="space-y-2 text-blue-800">
                <li>• Your final score is the average of all four criteria</li>
                <li>• Task 2 carries more weight than Task 1 (2:1 ratio)</li>
                <li>• Band 6.5 or above indicates good academic English proficiency</li>
                <li>• Band 7.0+ is typically required for university admission</li>
              </ul>
            </div>
          </div>
        )}

        {currentSection === 'practice' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Practice Prompts</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">Additional Task 1 Prompts</h3>
                  <div className="space-y-4">
                    {task1Prompts.slice(1).map((prompt, index) => (
                      <div key={index} className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900">{prompt.title}</h4>
                        <p className="text-blue-800 mb-2">{prompt.description}</p>
                        <p className="text-sm text-blue-700">{prompt.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-900 mb-4">Additional Task 2 Prompts</h3>
                  <div className="space-y-3">
                    {task2Prompts.slice(1).map((prompt, index) => (
                      <div key={index} className="bg-green-50 p-4 rounded-lg">
                        <p className="text-green-800">{prompt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setShowSampleAnswers(!showSampleAnswers)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  {showSampleAnswers ? 'Hide' : 'Show'} Model Answers
                </button>
              </div>

              {showSampleAnswers && (
                <div className="mt-6 space-y-6">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-purple-900 mb-3">Task 1 Model Answer (Band 8)</h4>
                    <div className="prose text-gray-700 bg-white p-4 rounded border">
                      <p>
                        The table illustrates the percentage of households with internet access across four countries 
                        from 2000 to 2020. <span className="bg-yellow-100">Overall, all countries experienced significant growth, 
                        with South Korea achieving the highest penetration rate by 2020.</span>
                      </p>
                      <p>
                        In 2000, South Korea led with 40% household internet access, followed by the USA (35%), 
                        UK (30%), and Japan (25%). <span className="bg-yellow-100">By 2020, this hierarchy had shifted dramatically, 
                        with South Korea reaching near-universal access at 98%.</span>
                      </p>
                      <p>
                        The most remarkable growth occurred between 2005 and 2015, when all countries saw 
                        substantial increases. South Korea maintained its leading position throughout, 
                        while Japan experienced the steepest growth rate, rising from 25% to 90%. 
                        <span className="bg-yellow-100">The UK and USA showed similar patterns, both reaching over 90% by 2020.</span>
                      </p>
                      <p>
                        In conclusion, while starting positions varied, all four developed nations achieved 
                        high internet penetration rates, reflecting the global digital transformation over these two decades.
                      </p>
                    </div>
                    <div className="mt-3 text-sm text-purple-700">
                      <strong>Annotations:</strong> <span className="bg-yellow-100">Highlighted sections show good overview statements and comparisons</span>
                    </div>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-purple-900 mb-3">Task 2 Model Answer (Band 8)</h4>
                    <div className="prose text-gray-700 bg-white p-4 rounded border">
                      <p>
                        <span className="bg-yellow-100">The debate over university education's primary focus—career preparation versus 
                        broad education—reflects differing philosophies about higher education's role in society.</span> 
                        While both approaches have merit, I believe a balanced combination serves students and society best.
                      </p>
                      <p>
                        Advocates for career-focused education argue that universities should prioritize practical skills 
                        and industry-relevant knowledge. This approach ensures graduates enter the workforce with 
                        immediately applicable competencies, reducing unemployment and skills gaps. 
                        <span className="bg-yellow-100">Countries like Germany have demonstrated success with this model through 
                        their dual education systems.</span>
                      </p>
                      <p>
                        Conversely, proponents of broad education contend that universities should cultivate critical thinking, 
                        cultural awareness, and intellectual curiosity. <span className="bg-yellow-100">This liberal arts approach 
                        produces well-rounded individuals capable of adapting to changing economic landscapes</span> and contributing 
                        to democratic discourse and cultural advancement.
                      </p>
                      <p>
                        In my opinion, the optimal approach integrates both perspectives. Universities should provide 
                        strong foundational knowledge in chosen fields while ensuring students develop transferable skills, 
                        ethical reasoning, and global awareness. This balanced education prepares graduates not just for 
                        their first job, but for lifelong learning and leadership in an increasingly complex world.
                      </p>
                    </div>
                    <div className="mt-3 text-sm text-purple-700">
                      <strong>Annotations:</strong> <span className="bg-yellow-100">Highlighted sections show clear thesis, examples, and balanced argument</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentSection === 'task2' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Task 2: Essay Writing</h2>
                <WordCounter text={task2Answer} minimum={250} />
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-6">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Instructions</h3>
                <p className="text-green-800 mb-3">
                  You should spend about <strong>20 minutes</strong> on this task. Write at least <strong>250 words</strong>.
                </p>
                <div className="bg-white p-4 rounded border">
                  <p className="text-gray-800 font-medium">
                    {task2Prompts[0]}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="task2-answer" className="block text-lg font-semibold text-gray-900 mb-3">
                  Your Essay
                </label>
                <textarea
                  id="task2-answer"
                  value={task2Answer}
                  onChange={(e) => setTask2Answer(e.target.value)}
                  placeholder="Write your essay here..."
                  className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <button
                onClick={() => setCurrentSection('submission')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Submit Test
              </button>
            </div>
          </div>
        )}

        {currentSection === 'submission' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Test Submitted Successfully!</h2>
              <p className="text-gray-600 mb-8">Your responses have been recorded and will be evaluated shortly.</p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Task 1 Summary</h3>
                  <p className="text-blue-700">Word Count: {task1Answer.trim().split(/\s+/).length} words</p>
                  <p className="text-blue-700">Status: {task1Answer.trim().split(/\s+/).length >= 150 ? 'Complete' : 'Below minimum'}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-2">Task 2 Summary</h3>
                  <p className="text-green-700">Word Count: {task2Answer.trim().split(/\s+/).length} words</p>
                  <p className="text-green-700">Status: {task2Answer.trim().split(/\s+/).length >= 250 ? 'Complete' : 'Below minimum'}</p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Next Steps</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Your responses will be evaluated within 24-48 hours</li>
                  <li>• Results will include detailed feedback and band scores</li>
                  <li>• Check the scoring rubric to understand assessment criteria</li>
                  <li>• Use the practice prompts to continue improving your skills</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-300">
            This test is designed for educational purposes and IELTS preparation. 
            For official IELTS testing, please visit the British Council or IDP Education websites.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;