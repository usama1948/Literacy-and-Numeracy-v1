

import React, { useState, useEffect, useCallback } from 'react';
import { TEST_DATA, TEST_DURATION_MINUTES } from './constants.js';
import { UserIcon, LockIcon, ArrowLeftIcon, ArrowRightIcon } from './components/icons.js';

// ---------- HEADER COMPONENT ---------- //
const Header = () => (
    React.createElement('div', { className: "w-full flex justify-end items-center px-4 py-2 text-sm" },
        React.createElement('div', { className: "text-gray-700 text-right" },
            React.createElement('h1', { className: "font-bold" }, "وكالة الغوث الدولية - برنامج التربية والتعليم"),
            React.createElement('h1', null, "وحدة التقويم")
        )
    )
);

// ---------- TEXT LOGO COMPONENT ---------- //
const TextLogo = () => (
    React.createElement('div', { className: "text-center mb-6" },
        React.createElement('h1', { className: "font-bold text-2xl text-gray-800" }, "وكالة الغوث الدولية"),
        React.createElement('p', { className: "text-xl text-gray-600" }, "برنامج التربية والتعليم")
    )
);


// ---------- LOGIN SCREEN COMPONENT ---------- //
const LoginScreen = ({ onLogin }) => {
    // FIX: Extracted the onSubmit handler to a named function to avoid potential type inference issues.
    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        React.createElement('div', { className: "w-full max-w-sm mx-auto p-8 bg-white border border-gray-200 rounded-lg shadow-md" },
            React.createElement(TextLogo, null),
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: "relative mb-4" },
                    React.createElement('div', { className: "absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none" },
                        React.createElement(UserIcon, null)
                    ),
                    React.createElement('input', { type: "text", placeholder: "اسم المستخدم", className: "w-full p-2 pr-4 pl-10 border rounded-md text-right" })
                ),
                React.createElement('div', { className: "relative mb-6" },
                     React.createElement('div', { className: "absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none" },
                        React.createElement(LockIcon, null)
                    ),
                    React.createElement('input', { type: "password", placeholder: "كلمة المرور", className: "w-full p-2 pr-4 pl-10 border rounded-md text-right" })
                ),
                React.createElement('button', { type: "submit", className: "w-full bg-[#D9534F] text-white py-2 px-4 rounded-md hover:bg-[#C9302C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9534F] flex items-center justify-center shadow-md border-b-4 border-[#B92C28] active:border-b-0 active:mt-1" },
                    React.createElement(ArrowLeftIcon, null)
                )
            )
        )
    );
};

// ---------- INSTRUCTIONS SCREEN COMPONENT ---------- //
const InstructionsScreen = ({ onContinue }) => {
    return (
        React.createElement('div', { className: "w-full max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-lg border-r-8 border-yellow-400" },
            React.createElement(Header, null),
            React.createElement('div', { className: "text-center my-8" },
                React.createElement(TextLogo, null),
                React.createElement('h1', { className: "text-4xl font-bold text-[#D9534F] mt-4" }, "التعليمات")
            ),
            React.createElement('div', { className: "text-right text-lg space-y-4 px-6" },
                React.createElement('p', null, "في هذا الاختبار، ستقرأ قصة أو مقالة وتجيب عن أسئلة حول ما قرأته. قد تجد بعض الأجزاء سهلة، وقد تجد بعضها صعبًا. للتنقل بين الصفحات، استخدم شريط التمرير. يمكنك أيضًا استخدام قلم التظليل لتمييز الكلمات أو العبارات أثناء القراءة."),
                React.createElement('p', null, "للإجابة على الأسئلة، اضغط على زر \"الأسئلة\" في الأسفل. استخدم الأسهم للتنقل بين الأسئلة.")
            ),

            React.createElement('div', { className: "mt-12 flex justify-between items-center px-6" },
                React.createElement('button', { onClick: onContinue, className: "bg-[#5BC0DE] text-white py-2 px-6 rounded-md hover:bg-[#31B0D5] shadow-md" },
                    "متابعة"
                ),
                 React.createElement('div', { className: "flex items-center space-x-4 space-x-reverse" },
                    React.createElement('button', { className: "p-2 rounded-full bg-gray-200 hover:bg-gray-300" },
                        React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" }))
                    )
                )
            )
        )
    );
};


// ---------- PASSWORD SCREEN COMPONENT ---------- //
const PasswordScreen = ({ sectionTitle, correctPassword, onSuccess }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === correctPassword) {
            onSuccess();
        } else {
            setError('كلمة المرور غير صحيحة. حاول مرة أخرى.');
        }
    };

    return (
        React.createElement('div', { className: "w-full max-w-xl mx-auto p-8 bg-white border border-gray-200 rounded-lg shadow-md text-center" },
            React.createElement(TextLogo, null),
            React.createElement('div', { className: "bg-[#D9534F] text-white p-4 rounded-t-md" },
                React.createElement('h2', { className: "text-2xl font-bold" }, sectionTitle)
            ),
            React.createElement('div', { className: "bg-red-50 p-6 rounded-b-md" },
                React.createElement('p', { className: "mb-4" }, "لديك 40 دقيقة للإجابة عن هذا الجزء من الاختبار."),
                React.createElement('p', { className: "mb-6" }, "هناك ساعة أعلى الشاشة على جهة اليمين تبين لك الوقت المتبقي."),
                React.createElement('p', { className: "mb-4" }, "يرجى الانتظار حتى يقوم مشرف الاختبار بتزويدك بكلمة المرور."),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('label', { htmlFor: "password-input", className: "block mb-2 font-bold" }, "كلمة المرور للجزء ", sectionTitle === 'الجزء الأول' ? 'الأول' : 'الثاني', ":"),
                    React.createElement('div', { className: "relative w-3/4 mx-auto" },
                        React.createElement('div', { className: "absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none" },
                            React.createElement(LockIcon, null)
                        ),
                        React.createElement('input', {
                            id: "password-input",
                            type: "password",
                            value: password,
                            onChange: (e) => {
                                // FIX: Cast e.currentTarget to HTMLInputElement to safely access the 'value' property.
                                setPassword((e.currentTarget as HTMLInputElement).value);
                                setError('');
                            },
                            className: `w-full p-2 pl-10 border rounded-md text-center ${error ? 'border-red-500' : 'border-gray-300'}`
                        })
                    ),
                    error && React.createElement('p', { className: "text-red-500 text-sm mt-2" }, error),
                    React.createElement('button', { type: "submit", className: "mt-6 bg-[#D9534F] text-white py-2 px-8 rounded-md hover:bg-[#C9302C] shadow-md border-b-4 border-[#B92C28] active:border-b-0 active:mt-1" },
                        "ابدأ"
                    )
                )
            )
        )
    );
};


// ---------- TIMER COMPONENT ---------- //
const Timer = ({ onTimeUp }) => {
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
        React.createElement('div', { className: "font-mono text-xl text-gray-700 bg-white px-3 py-1 rounded-md shadow-sm border" },
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
        )
    );
};


// ---------- QUESTION COMPONENT ---------- //
const QuestionComponent = ({ question, currentAnswer, onAnswerChange }) => {
    const renderQuestionType = () => {
        switch (question.type) {
            case 'multiple-choice-single':
                return (
                    React.createElement('div', { className: "space-y-4" },
                        question.options?.map((option, index) => {
                            const isChecked = currentAnswer?.value === option;
                            return (
                                React.createElement('label', { key: index, className: `flex items-center p-4 rounded-lg cursor-pointer transition-all border-2 ${isChecked ? 'bg-sky-100 border-sky-500 shadow-md' : 'bg-white hover:bg-sky-50 border-gray-200'}` },
                                    React.createElement('input', {
                                        type: "radio",
                                        name: `q_${question.id}`,
                                        value: option,
                                        checked: isChecked,
                                        onChange: (e) => {
                                            // FIX: Cast e.target to HTMLInputElement to safely access the 'value' property.
                                            onAnswerChange(question.id, (e.target as HTMLInputElement).value);
                                        },
                                        className: "sr-only peer"
                                    }),
                                     React.createElement('div', { className: "w-6 h-6 rounded-full border-2 border-gray-400 peer-checked:border-sky-600 flex items-center justify-center shrink-0" },
                                        React.createElement('div', { className: "w-3 h-3 rounded-full bg-sky-600 transition-transform scale-0 peer-checked:scale-100" })
                                    ),
                                    React.createElement('span', { className: "mr-4 text-lg text-gray-800" }, option)
                                )
                            );
                        })
                    )
                );
            case 'multiple-choice-multi':
                const handleMultiChange = (option) => {
                    const currentValues = Array.isArray(currentAnswer?.value) ? [...currentAnswer.value] : [];
                    if (currentValues.includes(option)) {
                        onAnswerChange(question.id, currentValues.filter(v => v !== option));
                    } else {
                        onAnswerChange(question.id, [...currentValues, option]);
                    }
                };
                return (
                    React.createElement('div', { className: "space-y-4" },
                        question.options?.map((option, index) => {
                             const isChecked = Array.isArray(currentAnswer?.value) && currentAnswer.value.includes(option);
                             return (
                                React.createElement('label', { key: index, className: `flex items-center p-4 rounded-lg cursor-pointer transition-all border-2 ${isChecked ? 'bg-sky-100 border-sky-500 shadow-md' : 'bg-white hover:bg-sky-50 border-gray-200'}` },
                                    React.createElement('input', {
                                        type: "checkbox",
                                        value: option,
                                        checked: isChecked,
                                        onChange: () => handleMultiChange(option),
                                        className: "sr-only peer"
                                    }),
                                    React.createElement('div', { className: "w-6 h-6 rounded border-2 border-gray-400 peer-checked:border-sky-600 peer-checked:bg-sky-600 flex items-center justify-center shrink-0 text-white" },
                                        React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-4 w-4 transition-transform scale-0 peer-checked:scale-100", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 3 },
                                            React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" })
                                        )
                                    ),
                                    React.createElement('span', { className: "mr-4 text-lg text-gray-800" }, option)
                                )
                             );
                        })
                    )
                );
            case 'fill-in-the-blank':
                return (
                     React.createElement('textarea', {
                        value: typeof currentAnswer?.value === 'string' ? currentAnswer.value : '',
                        onChange: (e) => {
                            // FIX: Cast e.target to HTMLTextAreaElement to safely access the 'value' property.
                            onAnswerChange(question.id, (e.target as HTMLTextAreaElement).value);
                        },
                        className: "w-full p-4 border-2 border-slate-300 rounded-lg text-lg text-right focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition",
                        placeholder: "اكتب إجابتك هنا...",
                        rows: 5
                    })
                );
            default:
                return null;
        }
    };
    
    return (
        React.createElement('div', { className: "p-6" },
            React.createElement('p', { className: "text-2xl font-bold mb-8 text-slate-800 leading-relaxed text-right" },
                React.createElement('span', { className: "text-slate-500 font-medium" }, currentAnswer?.questionId, ". "), question.text
            ),
            renderQuestionType()
        )
    );
};

// ---------- TEST SCREEN COMPONENT ---------- //
const TestScreen = ({ section, onComplete, answers, setAnswers }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    
    const handleAnswerChange = (questionId, value) => {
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

    const isQuestionAnswered = (questionId) => {
        const answer = answers.find(a => a.questionId === questionId);
        if (!answer) return false;
        if (Array.isArray(answer.value)) return answer.value.length > 0;
        return !!answer.value && String(answer.value).trim() !== '';
    };

    return (
        React.createElement('div', { className: "w-full h-[95vh] max-w-7xl mx-auto flex flex-col bg-slate-100/50 backdrop-blur-sm rounded-2xl shadow-2xl border-r-8 border-yellow-400 overflow-hidden" },
            // Header
            React.createElement('div', { className: "flex justify-between items-center p-4 border-b shrink-0 bg-white/60" },
                React.createElement(Header, null),
                React.createElement(Timer, { onTimeUp: onComplete })
            ),

            React.createElement('div', { className: "flex-grow flex flex-col md:flex-row gap-6 p-6 overflow-hidden" },
                // Left Panel: Passage
                React.createElement('div', { className: "w-full md:w-1/2 flex flex-col bg-white rounded-xl shadow-lg border" },
                    React.createElement('div', { className: "p-8 overflow-y-auto text-right leading-loose" },
                        React.createElement('h2', { className: "text-3xl font-bold text-[#D9534F] mb-4" }, section.passage.title),
                        React.createElement('img', { src: section.passage.imageUrl, alt: section.passage.title, className: "w-full h-auto max-h-80 object-cover rounded-lg my-6 shadow-md" }),
                        React.createElement('p', { className: "text-xl whitespace-pre-line text-slate-800" }, section.passage.content)
                    )
                ),

                // Right Panel: Questions
                React.createElement('div', { className: "w-full md:w-1/2 flex flex-col bg-slate-50 rounded-xl shadow-lg border overflow-hidden" },
                    // Question Navigator
                    React.createElement('div', { className: "p-4 border-b bg-slate-100/70" },
                        React.createElement('h3', { className: "text-lg font-semibold text-slate-700 mb-3 text-right" }, "الأسئلة"),
                        React.createElement('div', { className: "flex flex-wrap-reverse gap-2 justify-end" },
                            section.questions.map((q, index) => (
                                React.createElement('button', {
                                    key: q.id,
                                    onClick: () => setCurrentQuestionIndex(index),
                                    className: `w-10 h-10 rounded-md font-bold text-sm transition-all duration-200 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9534F]
                                        ${index === currentQuestionIndex 
                                            ? 'bg-[#D9534F] text-white border-red-600 shadow-md scale-110' 
                                            : isQuestionAnswered(q.id) 
                                                ? 'bg-emerald-500 text-white border-emerald-600' 
                                                : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border-slate-300'
                                        }`,
                                    'aria-label': `Go to question ${index + 1}`
                                },
                                    index + 1
                                )
                            ))
                        )
                    ),

                    // Question Display
                    React.createElement('div', { className: "flex-grow overflow-y-auto" },
                        React.createElement(QuestionComponent, {
                            question: currentQuestion,
                            currentAnswer: answers.find(a => a.questionId === currentQuestion.id),
                            onAnswerChange: handleAnswerChange
                        })
                    ),
                    
                    // Navigation Controls
                    React.createElement('div', { className: "flex justify-between items-center p-4 bg-slate-100/70 border-t mt-auto" },
                        currentQuestionIndex === section.questions.length - 1 ? (
                             React.createElement('button', { onClick: onComplete, className: "bg-emerald-600 text-white py-2 px-6 rounded-md hover:bg-emerald-700 font-bold shadow-sm" },
                                "إنهاء الجزء"
                            )
                        ) : (
                             React.createElement('button', {
                                onClick: () => setCurrentQuestionIndex(prev => Math.min(section.questions.length - 1, prev + 1)),
                                className: "bg-[#5BC0DE] text-white py-2 px-6 rounded-md hover:bg-[#31B0D5] flex items-center shadow-sm"
                            },
                                React.createElement('span', { className: "ml-2" }, "التالي"), React.createElement(ArrowLeftIcon, null)
                            )
                        ),

                        React.createElement('span', { className: "text-lg font-bold text-slate-600" }, `${currentQuestionIndex + 1} / ${section.questions.length}`),
                       
                        React.createElement('button', {
                            onClick: () => setCurrentQuestionIndex(prev => Math.max(0, prev - 1)),
                            disabled: currentQuestionIndex === 0,
                            className: "bg-slate-300 text-slate-800 py-2 px-6 rounded-md hover:bg-slate-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-sm"
                        },
                            React.createElement(ArrowRightIcon, null), React.createElement('span', { className: "mr-2" }, "السابق")
                        )
                    )
                )
            )
        )
    );
};

// ---------- BREAK/COMPLETION SCREENS ---------- //
const BreakScreen = ({ onContinue }) => (
    React.createElement('div', { className: "w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg text-center" },
        React.createElement('h2', { className: "text-3xl font-bold text-gray-800 mb-4" }, "وقت الاستراحة"),
        React.createElement('p', { className: "text-lg text-gray-600 mb-8" }, "لقد أكملت الجزء الأول. خذ استراحة قصيرة قبل أن تبدأ الجزء الثاني."),
        React.createElement('button', { onClick: onContinue, className: "bg-[#5CB85C] text-white py-3 px-8 rounded-md hover:bg-[#449D44] text-lg font-bold" },
            "ابدأ الجزء الثاني"
        )
    )
);

const CompletionScreen = ({ onRestart }) => (
    React.createElement('div', { className: "w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg text-center" },
        React.createElement(TextLogo, null),
        React.createElement('h2', { className: "text-3xl font-bold text-gray-800 mb-4" }, "أحسنت!"),
        React.createElement('p', { className: "text-lg text-gray-600 mb-8" }, "لقد أكملت الاختبار بنجاح. شكرًا لمشاركتك."),
        React.createElement('button', {
            onClick: onRestart,
            className: "bg-blue-500 text-white py-3 px-8 rounded-md hover:bg-blue-600 text-lg font-bold"
        },
            "البدء من جديد"
        )
    )
);


// ---------- MAIN APP COMPONENT ---------- //
const App = () => {
    const [appState, setAppState] = useState('LOGIN');
    const [answers, setAnswers] = useState([]);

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
                return React.createElement(LoginScreen, { onLogin: () => setAppState('INSTRUCTIONS') });
            case 'INSTRUCTIONS':
                return React.createElement(InstructionsScreen, { onContinue: () => setAppState('SECTION_1_PASSWORD') });
            case 'SECTION_1_PASSWORD':
                return React.createElement(PasswordScreen, { sectionTitle: "الجزء الأول", correctPassword: TEST_DATA[0].password_ar, onSuccess: () => setAppState('SECTION_1_TEST') });
            case 'SECTION_1_TEST':
                return React.createElement(TestScreen, { section: TEST_DATA[0], onComplete: handleSection1Complete, answers: answers, setAnswers: setAnswers });
            case 'BREAK':
                return React.createElement(BreakScreen, { onContinue: () => setAppState('SECTION_2_PASSWORD') });
            case 'SECTION_2_PASSWORD':
                return React.createElement(PasswordScreen, { sectionTitle: "الجزء الثاني", correctPassword: TEST_DATA[1].password_ar, onSuccess: () => setAppState('SECTION_2_TEST') });
            case 'SECTION_2_TEST':
                return React.createElement(TestScreen, { section: TEST_DATA[1], onComplete: handleSection2Complete, answers: answers, setAnswers: setAnswers });
            case 'COMPLETE':
                return React.createElement(CompletionScreen, { onRestart: handleRestart });
            default:
                return React.createElement('div', null, "حالة غير معروفة");
        }
    };

    return (
        React.createElement('div', { className: "min-h-screen w-full bg-gradient-to-br from-[#FADBD8] via-[#F5B7B1] to-[#E9967A] flex items-center justify-center p-4" },
            renderContent()
        )
    );
};

export default App;