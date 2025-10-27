
import React, { useState, useEffect, useCallback } from 'react';
import type { AppState, TestSection, Question, QuestionType, Answer } from './types';
import { TEST_DATA, TEST_DURATION_MINUTES } from './constants';
import { UserIcon, LockIcon, ArrowLeftIcon, ArrowRightIcon } from './components/icons';

// ---------- HEADER COMPONENT ---------- //
const Header = () => (
    <div className="w-full flex justify-end items-center px-4 py-2 text-sm">
        <div className="text-gray-700 text-right">
            <h1 className="font-bold">وكالة الغوث الدولية - برنامج التربية والتعليم</h1>
            <h1>وحدة التقويم</h1>
        </div>
    </div>
);

// ---------- TEXT LOGO COMPONENT ---------- //
const TextLogo = () => (
    <div className="text-center mb-6">
        <h1 className="font-bold text-2xl text-gray-800">وكالة الغوث الدولية</h1>
        <p className="text-xl text-gray-600">برنامج التربية والتعليم</p>
    </div>
);


// ---------- LOGIN SCREEN COMPONENT ---------- //
interface LoginScreenProps {
    onLogin: () => void;
}
const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    return (
        <div className="w-full max-w-sm mx-auto p-8 bg-white border border-gray-200 rounded-lg shadow-md">
            <TextLogo />
            <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                <div className="relative mb-4">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <UserIcon />
                    </div>
                    <input type="text" placeholder="اسم المستخدم" className="w-full p-2 pr-4 pl-10 border rounded-md text-right"/>
                </div>
                <div className="relative mb-6">
                     <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <LockIcon />
                    </div>
                    <input type="password" placeholder="كلمة المرور" className="w-full p-2 pr-4 pl-10 border rounded-md text-right"/>
                </div>
                <button type="submit" className="w-full bg-[#D9534F] text-white py-2 px-4 rounded-md hover:bg-[#C9302C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9534F] flex items-center justify-center shadow-md border-b-4 border-[#B92C28] active:border-b-0 active:mt-1">
                    <ArrowLeftIcon />
                </button>
            </form>
        </div>
    );
};

// ---------- INSTALL PWA COMPONENT ---------- //
const InstallPWA: React.FC = () => {
    const [installPrompt, setInstallPrompt] = useState<any>(null);

    useEffect(() => {
        const handler = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e);
        };
        window.addEventListener('beforeinstallprompt', handler);

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleInstallClick = () => {
        if (!installPrompt) {
            return;
        }
        installPrompt.prompt();
        installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the PWA installation prompt');
            } else {
                console.log('User dismissed the PWA installation prompt');
            }
            setInstallPrompt(null);
        });
    };
    
    // Only render if the browser supports installation and the app isn't already installed
    if (!installPrompt) {
        return null;
    }

    return (
        <div className="mt-8 mx-6 p-6 bg-sky-50 border-2 border-sky-200 rounded-lg text-right flex justify-between items-center">
            <div>
                <h3 className="font-bold text-xl text-sky-800 mb-2">العمل بدون انترنت</h3>
                <p className="text-sky-700">
                    لأفضل أداء، قم بتثبيت هذا التطبيق على الجهاز. سيسمح لك هذا باستخدامه دون الحاجة لاتصال بالإنترنت.
                </p>
            </div>
            <button
                onClick={handleInstallClick}
                className="bg-sky-600 text-white py-2 px-5 rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 flex items-center shadow-md shrink-0 ml-4"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>تثبيت التطبيق</span>
            </button>
        </div>
    );
};

// ---------- INSTRUCTIONS SCREEN COMPONENT ---------- //
interface InstructionsScreenProps {
    onContinue: () => void;
}
const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ onContinue }) => {
    return (
        <div className="w-full max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-lg border-r-8 border-yellow-400">
            <Header />
            <div className="text-center my-8">
                <TextLogo />
                <h1 className="text-4xl font-bold text-[#D9534F] mt-4">التعليمات</h1>
            </div>
            <div className="text-right text-lg space-y-4 px-6">
                <p>في هذا الاختبار، ستقرأ قصة أو مقالة وتجيب عن أسئلة حول ما قرأته. قد تجد بعض الأجزاء سهلة، وقد تجد بعضها صعبًا. للتنقل بين الصفحات، استخدم شريط التمرير. يمكنك أيضًا استخدام قلم التظليل لتمييز الكلمات أو العبارات أثناء القراءة.</p>
                <p>للإجابة على الأسئلة، اضغط على زر "الأسئلة" في الأسفل. استخدم الأسهم للتنقل بين الأسئلة.</p>
            </div>
            
            <InstallPWA />

            <div className="mt-12 flex justify-between items-center px-6">
                <button onClick={onContinue} className="bg-[#5BC0DE] text-white py-2 px-6 rounded-md hover:bg-[#31B0D5] shadow-md">
                    متابعة
                </button>
                 <div className="flex items-center space-x-4 space-x-reverse">
                    <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};


// ---------- PASSWORD SCREEN COMPONENT ---------- //
interface PasswordScreenProps {
    sectionTitle: string;
    correctPassword: string;
    onSuccess: () => void;
}
const PasswordScreen: React.FC<PasswordScreenProps> = ({ sectionTitle, correctPassword, onSuccess }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === correctPassword) {
            onSuccess();
        } else {
            setError('كلمة المرور غير صحيحة. حاول مرة أخرى.');
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto p-8 bg-white border border-gray-200 rounded-lg shadow-md text-center">
            <TextLogo />
            <div className="bg-[#D9534F] text-white p-4 rounded-t-md">
                <h2 className="text-2xl font-bold">{sectionTitle}</h2>
            </div>
            <div className="bg-red-50 p-6 rounded-b-md">
                <p className="mb-4">لديك 40 دقيقة للإجابة عن هذا الجزء من الاختبار.</p>
                <p className="mb-6">هناك ساعة أعلى الشاشة على جهة اليمين تبين لك الوقت المتبقي.</p>
                <p className="mb-4">يرجى الانتظار حتى يقوم مشرف الاختبار بتزويدك بكلمة المرور.</p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="password-input" className="block mb-2 font-bold">كلمة المرور للجزء {sectionTitle === 'الجزء الأول' ? 'الأول' : 'الثاني'}:</label>
                    <div className="relative w-3/4 mx-auto">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <LockIcon />
                        </div>
                        <input
                            id="password-input"
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError('');
                            }}
                            className={`w-full p-2 pl-10 border rounded-md text-center ${error ? 'border-red-500' : 'border-gray-300'}`}
                        />
                    </div>
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    <button type="submit" className="mt-6 bg-[#D9534F] text-white py-2 px-8 rounded-md hover:bg-[#C9302C] shadow-md border-b-4 border-[#B92C28] active:border-b-0 active:mt-1">
                        ابدأ
                    </button>
                </form>
            </div>
        </div>
    );
};


// ---------- TIMER COMPONENT ---------- //
interface TimerProps {
    onTimeUp: () => void;
}
const Timer: React.FC<TimerProps> = ({ onTimeUp }) => {
    const [timeLeft, setTimeLeft] = useState(TEST_DURATION_MINUTES * 60);

    useEffect(() => {
        if (timeLeft <= 0) {
            onTimeUp();
            return;
        }

        const intervalId = setInterval(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [timeLeft, onTimeUp]);
    
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <div className="font-mono text-xl text-gray-700 bg-white px-3 py-1 rounded-md shadow-sm border">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
    );
};


// ---------- QUESTION COMPONENT ---------- //
interface QuestionComponentProps {
    question: Question;
    currentAnswer: Answer | undefined;
    onAnswerChange: (questionId: number, value: string | string[]) => void;
}
const QuestionComponent: React.FC<QuestionComponentProps> = ({ question, currentAnswer, onAnswerChange }) => {
    const renderQuestionType = () => {
        switch (question.type) {
            case 'multiple-choice-single':
                return (
                    <div className="space-y-4">
                        {question.options?.map((option, index) => {
                            const isChecked = currentAnswer?.value === option;
                            return (
                                <label key={index} className={`flex items-center p-4 rounded-lg cursor-pointer transition-all border-2 ${isChecked ? 'bg-sky-100 border-sky-500 shadow-md' : 'bg-white hover:bg-sky-50 border-gray-200'}`}>
                                    <input
                                        type="radio"
                                        name={`q_${question.id}`}
                                        value={option}
                                        checked={isChecked}
                                        onChange={(e) => onAnswerChange(question.id, e.target.value)}
                                        className="sr-only peer"
                                    />
                                     <div className="w-6 h-6 rounded-full border-2 border-gray-400 peer-checked:border-sky-600 flex items-center justify-center shrink-0">
                                        <div className="w-3 h-3 rounded-full bg-sky-600 transition-transform scale-0 peer-checked:scale-100"></div>
                                    </div>
                                    <span className="mr-4 text-lg text-gray-800">{option}</span>
                                </label>
                            );
                        })}
                    </div>
                );
            case 'multiple-choice-multi':
                const handleMultiChange = (option: string) => {
                    const currentValues = Array.isArray(currentAnswer?.value) ? [...currentAnswer.value] : [];
                    if (currentValues.includes(option)) {
                        onAnswerChange(question.id, currentValues.filter(v => v !== option));
                    } else {
                        onAnswerChange(question.id, [...currentValues, option]);
                    }
                };
                return (
                    <div className="space-y-4">
                        {question.options?.map((option, index) => {
                             const isChecked = Array.isArray(currentAnswer?.value) && currentAnswer.value.includes(option);
                             return (
                                <label key={index} className={`flex items-center p-4 rounded-lg cursor-pointer transition-all border-2 ${isChecked ? 'bg-sky-100 border-sky-500 shadow-md' : 'bg-white hover:bg-sky-50 border-gray-200'}`}>
                                    <input
                                        type="checkbox"
                                        value={option}
                                        checked={isChecked}
                                        onChange={() => handleMultiChange(option)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-6 h-6 rounded border-2 border-gray-400 peer-checked:border-sky-600 peer-checked:bg-sky-600 flex items-center justify-center shrink-0 text-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform scale-0 peer-checked:scale-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="mr-4 text-lg text-gray-800">{option}</span>
                                </label>
                             );
                        })}
                    </div>
                );
            case 'fill-in-the-blank':
                return (
                     <textarea
                        value={typeof currentAnswer?.value === 'string' ? currentAnswer.value : ''}
                        onChange={(e) => onAnswerChange(question.id, e.target.value)}
                        className="w-full p-4 border-2 border-slate-300 rounded-lg text-lg text-right focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition"
                        placeholder="اكتب إجابتك هنا..."
                        rows={5}
                    />
                );
            default:
                return null;
        }
    };
    
    return (
        <div className="p-6">
            <p className="text-2xl font-bold mb-8 text-slate-800 leading-relaxed text-right">
                <span className="text-slate-500 font-medium">{currentAnswer?.questionId}.</span> {question.text}
            </p>
            {renderQuestionType()}
        </div>
    );
};

// ---------- TEST SCREEN COMPONENT ---------- //
interface TestScreenProps {
    section: TestSection;
    onComplete: () => void;
    answers: Answer[];
    setAnswers: React.Dispatch<React.SetStateAction<Answer[]>>;
}
const TestScreen: React.FC<TestScreenProps> = ({ section, onComplete, answers, setAnswers }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    
    const handleAnswerChange = (questionId: number, value: string | string[]) => {
        setAnswers(prevAnswers => {
            const existingAnswerIndex = prevAnswers.findIndex(a => a.questionId === questionId);
            if (existingAnswerIndex > -1) {
                const newAnswers = [...prevAnswers];
                newAnswers[existingAnswerIndex] = { questionId, value };
                return newAnswers;
            }
            return [...prevAnswers, { questionId, value }];
        });
    };

    const currentQuestion = section.questions[currentQuestionIndex];
    const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);

    const isQuestionAnswered = (questionId: number) => {
        const answer = answers.find(a => a.questionId === questionId);
        if (!answer) return false;
        if (Array.isArray(answer.value)) return answer.value.length > 0;
        return !!answer.value && String(answer.value).trim() !== '';
    };

    return (
        <div className="w-full h-[95vh] max-w-7xl mx-auto flex flex-col bg-slate-100/50 backdrop-blur-sm rounded-2xl shadow-2xl border-r-8 border-yellow-400 overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b shrink-0 bg-white/60">
                <Header />
                <Timer onTimeUp={onComplete} />
            </div>

            <div className="flex-grow flex flex-col md:flex-row gap-6 p-6 overflow-hidden">
                {/* Left Panel: Passage */}
                <div className="w-full md:w-1/2 flex flex-col bg-white rounded-xl shadow-lg border">
                    <div className="p-8 overflow-y-auto text-right leading-loose">
                        <h2 className="text-3xl font-bold text-[#D9534F] mb-4">{section.passage.title}</h2>
                        <img src={section.passage.imageUrl} alt={section.passage.title} className="w-full h-auto max-h-80 object-cover rounded-lg my-6 shadow-md"/>
                        <p className="text-xl whitespace-pre-line text-slate-800">{section.passage.content}</p>
                    </div>
                </div>

                {/* Right Panel: Questions */}
                <div className="w-full md:w-1/2 flex flex-col bg-slate-50 rounded-xl shadow-lg border overflow-hidden">
                    {/* Question Navigator */}
                    <div className="p-4 border-b bg-slate-100/70">
                        <h3 className="text-lg font-semibold text-slate-700 mb-3 text-right">الأسئلة</h3>
                        <div className="flex flex-wrap-reverse gap-2 justify-end">
                            {section.questions.map((q, index) => (
                                <button
                                    key={q.id}
                                    onClick={() => setCurrentQuestionIndex(index)}
                                    className={`w-10 h-10 rounded-md font-bold text-sm transition-all duration-200 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9534F]
                                        ${index === currentQuestionIndex 
                                            ? 'bg-[#D9534F] text-white border-red-600 shadow-md scale-110' 
                                            : isQuestionAnswered(q.id) 
                                                ? 'bg-emerald-500 text-white border-emerald-600' 
                                                : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border-slate-300'
                                        }`
                                    }
                                    aria-label={`Go to question ${index + 1}`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Question Display */}
                    <div className="flex-grow overflow-y-auto">
                        <QuestionComponent
                            question={currentQuestion}
                            currentAnswer={answers.find(a => a.questionId === currentQuestion.id)}
                            onAnswerChange={handleAnswerChange}
                        />
                    </div>
                    
                    {/* Navigation Controls */}
                    <div className="flex justify-between items-center p-4 bg-slate-100/70 border-t mt-auto">
                        {currentQuestionIndex === section.questions.length - 1 ? (
                             <button onClick={onComplete} className="bg-emerald-600 text-white py-2 px-6 rounded-md hover:bg-emerald-700 font-bold shadow-sm">
                                إنهاء الجزء
                            </button>
                        ) : (
                             <button 
                                onClick={() => setCurrentQuestionIndex(prev => Math.min(section.questions.length - 1, prev + 1))}
                                className="bg-[#5BC0DE] text-white py-2 px-6 rounded-md hover:bg-[#31B0D5] flex items-center shadow-sm"
                            >
                                <span className="ml-2">التالي</span> <ArrowLeftIcon />
                            </button>
                        )}

                        <span className="text-lg font-bold text-slate-600">{currentQuestionIndex + 1} / {section.questions.length}</span>
                       
                        <button 
                            onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                            disabled={currentQuestionIndex === 0}
                            className="bg-slate-300 text-slate-800 py-2 px-6 rounded-md hover:bg-slate-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-sm"
                        >
                            <ArrowRightIcon /> <span className="mr-2">السابق</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ---------- BREAK/COMPLETION SCREENS ---------- //
const BreakScreen: React.FC<{ onContinue: () => void }> = ({ onContinue }) => (
    <div className="w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">وقت الاستراحة</h2>
        <p className="text-lg text-gray-600 mb-8">لقد أكملت الجزء الأول. خذ استراحة قصيرة قبل أن تبدأ الجزء الثاني.</p>
        <button onClick={onContinue} className="bg-[#5CB85C] text-white py-3 px-8 rounded-md hover:bg-[#449D44] text-lg font-bold">
            ابدأ الجزء الثاني
        </button>
    </div>
);

interface CompletionScreenProps {
  onRestart: () => void;
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ onRestart }) => (
    <div className="w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg text-center">
        <TextLogo />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">أحسنت!</h2>
        <p className="text-lg text-gray-600 mb-8">لقد أكملت الاختبار بنجاح. شكرًا لمشاركتك.</p>
        <button 
            onClick={onRestart}
            className="bg-blue-500 text-white py-3 px-8 rounded-md hover:bg-blue-600 text-lg font-bold"
        >
            البدء من جديد
        </button>
    </div>
);


// ---------- MAIN APP COMPONENT ---------- //
const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('LOGIN');
    const [answers, setAnswers] = useState<Answer[]>([]);
    
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('ServiceWorker registration successful with scope: ', registration.scope);
                    })
                    .catch(error => {
                        console.log('ServiceWorker registration failed: ', error);
                    });
            });
        }
    }, []);

    const handleSection1Complete = useCallback(() => {
        setAppState('BREAK');
    }, []);

    const handleSection2Complete = useCallback(() => {
        setAppState('COMPLETE');
    }, []);

    const handleRestart = () => {
        setAnswers([]);
        setAppState('LOGIN');
    };
    
    const renderContent = () => {
        switch (appState) {
            case 'LOGIN':
                return <LoginScreen onLogin={() => setAppState('INSTRUCTIONS')} />;
            case 'INSTRUCTIONS':
                return <InstructionsScreen onContinue={() => setAppState('SECTION_1_PASSWORD')} />;
            case 'SECTION_1_PASSWORD':
                return <PasswordScreen sectionTitle="الجزء الأول" correctPassword={TEST_DATA[0].password_ar} onSuccess={() => setAppState('SECTION_1_TEST')} />;
            case 'SECTION_1_TEST':
                return <TestScreen section={TEST_DATA[0]} onComplete={handleSection1Complete} answers={answers} setAnswers={setAnswers} />;
            case 'BREAK':
                return <BreakScreen onContinue={() => setAppState('SECTION_2_PASSWORD')} />;
            case 'SECTION_2_PASSWORD':
                return <PasswordScreen sectionTitle="الجزء الثاني" correctPassword={TEST_DATA[1].password_ar} onSuccess={() => setAppState('SECTION_2_TEST')} />;
            case 'SECTION_2_TEST':
                return <TestScreen section={TEST_DATA[1]} onComplete={handleSection2Complete} answers={answers} setAnswers={setAnswers} />;
            case 'COMPLETE':
                return <CompletionScreen onRestart={handleRestart} />;
            default:
                return <div>حالة غير معروفة</div>;
        }
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-[#FADBD8] via-[#F5B7B1] to-[#E9967A] flex items-center justify-center p-4">
            {renderContent()}
        </div>
    );
};

export default App;