import React from 'react'
import type { FormEvent } from 'react'
import NavBar from '~/components/Navbar'
import FileUploader from "~/components/FileUploader";

const Upload = () => {
    const [isProcessing, setIsProcessing] = React.useState(false);
    const [statusText, setStatusText] = React.useState('');
    const [file, setFile] = React.useState<File | null>(null);

    function handleFileSelect(selectedFile: File | null) {
        setFile(selectedFile)
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!file) {
            alert('Please upload a resume file');
            return;
        }

        const form = e.currentTarget;
        const formData = new FormData(form);

        const companyName = formData.get('companyName') as string;
        const jobTitle = formData.get('jobTitle') as string;
        const jobDescription = formData.get('jobDescription') as string;

        // Validation
        if (!companyName || !jobTitle || !jobDescription) {
            alert('Please fill in all fields');
            return;
        }

        setIsProcessing(true);
        setStatusText('Analyzing your resume...');

        try {
            // FormData oluştur ve dosyayı ekle
            const uploadData = new FormData();
            uploadData.append('file', file);
            uploadData.append('companyName', companyName);
            uploadData.append('jobTitle', jobTitle);
            uploadData.append('jobDescription', jobDescription);

            // API çağrısı yap
            const response = await fetch('/api/analyze-resume', {
                method: 'POST',
                body: uploadData,
            });

            if (!response.ok) {
                throw new Error('Analysis failed');
            }

            const result = await response.json();
            console.log('Analysis result:', result);

            // Sonuç sayfasına yönlendir veya sonuçları göster
            // navigate('/results', { state: { result } });

        } catch (error) {
            console.error('Error analyzing resume:', error);
            alert('Failed to analyze resume. Please try again.');
        } finally {
            setIsProcessing(false);
            setStatusText('');
        }
    }

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
            <NavBar/>
            <section className="main-section">
                <div className="page-heading py-16 max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-bold text-center mb-4">
                        Smart feedback for your dream job
                    </h1>
                    {
                        isProcessing ? (
                            <div className="text-center">
                                <h2 className="text-2xl mb-6">{statusText}</h2>
                                <img
                                    src='/images/resume-scan.gif'
                                    className='w-full max-w-md mx-auto'
                                    alt='scanning'
                                />
                            </div>
                        ) : (
                            <h2 className="text-xl text-center text-gray-600">
                                Drop your resume for an ATS score and improvement tips
                            </h2>
                        )
                    }
                    {!isProcessing && (
                        <form
                            id='upload-form'
                            onSubmit={handleSubmit}
                            className='flex flex-col gap-6 mt-8 bg-white p-8 rounded-lg shadow-lg'
                        >
                            <div className='form-div'>
                                <label
                                    htmlFor='companyName'
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Company Name *
                                </label>
                                <input
                                    type='text'
                                    name='companyName'
                                    placeholder='e.g., Google, Microsoft'
                                    id='companyName'
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            <div className='form-div'>
                                <label
                                    htmlFor='jobTitle'
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Job Title *
                                </label>
                                <input
                                    type='text'
                                    name='jobTitle'
                                    placeholder='e.g., Senior Software Engineer'
                                    id='jobTitle'
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            <div className='form-div'>
                                <label
                                    htmlFor='jobDescription'
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Job Description *
                                </label>
                                <textarea
                                    rows={5}
                                    name='jobDescription'
                                    placeholder='Paste the full job description here...'
                                    id='jobDescription'
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                />
                            </div>

                            <div className='form-div'>
                                <label
                                    htmlFor='uploader'
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Upload Resume *
                                </label>
                                <FileUploader onFileSelect={handleFileSelect}/>
                            </div>

                            <button
                                type='submit'
                                disabled={!file}
                                className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
                                    file
                                        ? 'bg-blue-600 hover:bg-blue-700 active:scale-95 cursor-pointer'
                                        : 'bg-gray-300 cursor-not-allowed'
                                }`}
                            >
                                Analyze Resume
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </main>
    )
}

export default Upload