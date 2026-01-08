import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import type { ApiQuestion } from '@/lib/types/assessment.types'
import { validateFile, formatFileSize } from '@/lib/utils/fileValidation'
import { useState, useRef } from 'react'
import { Upload, X, FileText, Eye, Download } from 'lucide-react'
import { FilePreview } from '@/components/assessment/FilePreview'

interface FileUploadQuestionProps {
  question: ApiQuestion
  uploadedFile?: File | {
    fileId: number
    filename: string
    extension: string
    size: number
    downloadUrl?: string
    previewUrl?: string
  }
  onChange: (file: File | null) => void
  readOnly?: boolean
}

export function FileUploadQuestion({
  question,
  uploadedFile,
  onChange,
  readOnly = false
}: FileUploadQuestionProps) {
  const [error, setError] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const validation = validateFile(file)
    if (!validation.valid) {
      setError(validation.error || 'Invalid file')
      setSelectedFile(null)
      return
    }

    setError('')
    setSelectedFile(file)
    onChange(file)
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    // Notify parent that file was removed
    // Only new files (File objects) can be removed
    // Existing files (with fileId) cannot be removed, only replaced
    onChange(null)
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handlePreview = () => {
    setPreviewOpen(true)
  }

  const handleDownload = () => {
    if (uploadedFile && 'downloadUrl' in uploadedFile && uploadedFile.downloadUrl) {
      window.open(uploadedFile.downloadUrl, '_blank')
    }
  }

  const displayFile = selectedFile || uploadedFile
  const displayFileName = selectedFile 
    ? selectedFile.name 
    : uploadedFile && 'filename' in uploadedFile
      ? uploadedFile.filename
      : uploadedFile && 'name' in uploadedFile
        ? uploadedFile.name
        : null
  
  const displayFileSize = selectedFile
    ? selectedFile.size
    : uploadedFile && 'size' in uploadedFile
      ? uploadedFile.size
      : null

  const existingFile = !selectedFile && uploadedFile && 'fileId' in uploadedFile ? uploadedFile : null
  const hasPreview = existingFile?.previewUrl && existingFile?.downloadUrl
  const isImage = existingFile?.extension && ['jpg', 'jpeg', 'png'].includes(existingFile.extension.toLowerCase())
  const isPDF = existingFile?.extension && existingFile.extension.toLowerCase() === 'pdf'
  const canAutoPreview = isImage || isPDF

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-base font-semibold">
          {question.question}
        </Label>
        
        <div className="text-sm text-gray-500 space-y-1">
          <p>Allowed file types: .doc, .docx, .pdf, .jpg, .jpeg, .png</p>
          <p>Maximum file size: 2MB</p>
        </div>
      </div>

      <div className="space-y-3">
        {!displayFile ? (
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mb-3" />
            <Button
              type="button"
              onClick={handleUploadClick}
              disabled={readOnly}
              className="bg-accent hover:bg-accent/90"
            >
              Upload File
            </Button>
            <p className="text-xs text-gray-500 mt-2">
              Click to browse files
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <FileText className="w-10 h-10 text-blue-500 flex-shrink-0" />
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">
                {displayFileName}
              </p>
              <p className="text-xs text-gray-500">
                {displayFileSize ? formatFileSize(displayFileSize) : ''}
              </p>
            </div>

            {!readOnly && (selectedFile || (uploadedFile instanceof File)) && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleRemoveFile}
                className="flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}

        {hasPreview && canAutoPreview && (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handlePreview}
              className="flex-1"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownload}
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        )}

        {hasPreview && !canAutoPreview && (
          <Button
            type="button"
            variant="outline"
            onClick={handleDownload}
            className="w-full"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        )}

        {displayFile && !readOnly && (
          <Button
            type="button"
            variant="outline"
            onClick={handleUploadClick}
            className="w-full"
          >
            Replace File
          </Button>
        )}

        <Input
          ref={fileInputRef}
          type="file"
          accept=".doc,.docx,.pdf,.jpg,.jpeg,.png"
          onChange={handleFileSelect}
          className="hidden"
          disabled={readOnly}
        />

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {readOnly && !displayFile && (
          <p className="text-sm text-gray-500 italic">
            No file uploaded
          </p>
        )}
      </div>

      {existingFile && hasPreview && (
        <FilePreview
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          filename={existingFile.filename}
          extension={existingFile.extension}
          previewUrl={existingFile.previewUrl!}
          downloadUrl={existingFile.downloadUrl!}
        />
      )}
    </div>
  )
}
