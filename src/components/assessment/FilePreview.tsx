import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download, Loader2 } from 'lucide-react'

interface FilePreviewProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  filename: string
  extension: string
  previewUrl: string
  downloadUrl: string
}

export function FilePreview({
  open,
  onOpenChange,
  filename,
  extension,
  previewUrl,
  downloadUrl,
}: FilePreviewProps) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  const isImage = ['jpg', 'jpeg', 'png'].includes(extension.toLowerCase())
  const isPDF = extension.toLowerCase() === 'pdf'
  const isDoc = ['doc', 'docx'].includes(extension.toLowerCase())

  const handleDownload = () => {
    window.open(downloadUrl, '_blank')
  }

  const handleLoad = () => {
    setLoading(false)
  }

  const handleError = () => {
    setLoading(false)
    setError('Failed to load file preview')
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) {
      setLoading(true)
      setError('')
    }
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="truncate pr-4">{filename}</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="flex-shrink-0"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {loading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-2">
                <p className="text-red-600">{error}</p>
                <Button onClick={handleDownload} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download File Instead
                </Button>
              </div>
            </div>
          )}

          {isImage && (
            <img
              src={previewUrl}
              alt={filename}
              className={`w-full h-full object-contain ${loading ? 'hidden' : ''}`}
              onLoad={handleLoad}
              onError={handleError}
            />
          )}

          {isPDF && (
            <iframe
              src={previewUrl}
              title={filename}
              className={`w-full h-[70vh] border-0 ${loading ? 'hidden' : ''}`}
              onLoad={handleLoad}
              onError={handleError}
            />
          )}

          {isDoc && (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <p className="text-gray-600">
                Preview not available for .{extension} files
              </p>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download to View
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
