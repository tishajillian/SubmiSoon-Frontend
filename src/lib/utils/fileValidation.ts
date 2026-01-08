const ALLOWED_EXTENSIONS = ['.doc', '.docx', '.pdf', '.jpg', '.jpeg', '.png']
const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB in bytes

export interface FileValidationResult {
  valid: boolean
  error?: string
}

export function isFileObject(file: any): file is File {
  return file instanceof File
}

export function isExistingFile(file: any): file is { fileId: number; filename: string; extension: string; size: number } {
  return file && typeof file === 'object' && 'fileId' in file
}

export function validateFile(file: File): FileValidationResult {
  const fileName = file.name.toLowerCase()
  const extension = fileName.substring(fileName.lastIndexOf('.'))

  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return {
      valid: false,
      error: `File type not allowed. Allowed types: ${ALLOWED_EXTENSIONS.join(', ')}`
    }
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds 2MB limit. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`
    }
  }

  return { valid: true }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
