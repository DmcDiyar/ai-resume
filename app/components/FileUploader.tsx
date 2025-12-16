import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { formatSize } from "../../utils";

interface FileUploaderProps {
    onFileSelect?: (file: File | null) => void,
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
    const [file, setFile] = useState<File | null>(null)

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const selectedFile = acceptedFiles[0] || null
        setFile(selectedFile)
        onFileSelect?.(selectedFile)
    }, [onFileSelect])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        multiple: false,
        accept: { 'application/pdf': ['.pdf'] },
        maxSize: 20 * 1024 * 1024
    })

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation()
        setFile(null)
        onFileSelect?.(null)
    }

    return (
        <div className='w-full'>
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 transition-all duration-200 ${
                    isDragActive
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:border-gray-400'
                }`}
            >
                <input {...getInputProps()} />
                {file ? (
                    <div
                        className='flex items-center justify-between bg-gray-50 p-4 rounded-lg'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center space-x-3">
                            <img src='/images/pdf.png' alt='pdf' className='w-10 h-10' />
                            <div>
                                <p className="text-sm text-gray-700 font-medium truncate max-w-xs">
                                    {file.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                        </div>
                        <button
                            className='p-2 hover:bg-gray-200 rounded-full transition-colors'
                            onClick={handleRemove}
                            type='button'
                            aria-label="Remove file"
                        >
                            <img src='/icons/cross.svg' alt='remove' className='w-4 h-4' />
                        </button>
                    </div>
                ) : (
                    <div className='text-center'>
                        <div className='mx-auto w-16 h-16 flex items-center justify-center mb-4'>
                            <img src='/icons/info.svg' alt='upload' className='w-16 h-16' />
                        </div>
                        <p className='text-base text-gray-600 mb-1'>
                            <span className='font-semibold text-blue-600'>
                                Click to upload
                            </span> or drag and drop
                        </p>
                        <p className='text-sm text-gray-500'>PDF (max 20 MB)</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default FileUploader