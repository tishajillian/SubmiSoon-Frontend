import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { AlertTriangle, AlertCircle, type LucideIcon } from 'lucide-react'

type ConfirmationVariant = 'submit' | 'cancel'

interface ModalConfig {
    icon: LucideIcon
    iconBgColor: string
    iconColor: string
    title: string
    question: string
    warningBgColor: string
    warningTextColor: string
    warningMessage: string
    cancelButtonText: string
    confirmButtonText: string
    confirmButtonLoadingText: string | null
    confirmButtonVariant: 'accent' | 'destructive'
}

interface AssessmentConfirmationModalProps {
    variant: ConfirmationVariant
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    totalQuestions: number
    answeredQuestions: number
    isLoading?: boolean
}

const MODAL_CONFIG: Record<ConfirmationVariant, ModalConfig> = {
    submit: {
        icon: AlertTriangle,
        iconBgColor: 'bg-orange-100',
        iconColor: 'text-orange-600',
        title: 'Submit Assessment',
        question: 'Are you sure you want to submit this assessment?',
        warningBgColor: 'bg-yellow-50 border border-yellow-200',
        warningTextColor: 'text-yellow-800',
        warningMessage: 'Warning: You cannot edit your answers after submission',
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Confirm Submit',
        confirmButtonLoadingText: 'Submitting...',
        confirmButtonVariant: 'accent',
    },
    cancel: {
        icon: AlertCircle,
        iconBgColor: 'bg-blue-100',
        iconColor: 'text-blue-600',
        title: 'Discard Changes?',
        question: 'Are you sure you want to leave without saving your changes?',
        warningBgColor: 'bg-red-50 border border-red-200',
        warningTextColor: 'text-red-800',
        warningMessage: 'All unsaved answers will be lost',
        cancelButtonText: 'Keep Editing',
        confirmButtonText: 'Discard Changes',
        confirmButtonLoadingText: null,
        confirmButtonVariant: 'destructive',
    },
}

export function AssessmentConfirmationModal({
  variant,
  isOpen,
  onClose,
  onConfirm,
  totalQuestions,
  answeredQuestions,
  isLoading = false
}: AssessmentConfirmationModalProps) {
  const config = MODAL_CONFIG[variant]
  const Icon = config.icon
  const allAnswered = answeredQuestions === totalQuestions

  const confirmButtonClass = config.confirmButtonVariant === 'accent'
    ? 'bg-accent hover:bg-accent/90'
    : 'bg-red-600 hover:bg-red-700 text-white'

  const confirmButtonText = isLoading && config.confirmButtonLoadingText
    ? config.confirmButtonLoadingText
    : config.confirmButtonText
    
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full ${config.iconBgColor} flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-6 h-6 ${config.iconColor}`} />
            </div>
            <AlertDialogTitle className="text-xl">
              {config.title}
            </AlertDialogTitle>
          </div>
        </AlertDialogHeader>
        <AlertDialogDescription className="space-y-4 text-base">
          <p className="font-semibold text-gray-900">
            {config.question}
          </p>
          <div className={`${config.warningBgColor} rounded-lg p-4 space-y-2`}>
            <p className={`text-sm ${config.warningTextColor} font-medium`}>
              {config.warningMessage}
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Questions Answered:</span>{' '}
              <span className="ml-1 px-2 py-1 border border-emerald-600 rounded-sm bg-emerald-600 text-gray-50">
                {answeredQuestions} / {totalQuestions}
              </span>
            </p>
            
            {allAnswered ? (
              <p className="text-sm text-emerald-600 font-medium mt-2">
                All questions have been answered
              </p>
            ) : (
              <p className="text-sm text-red-600 font-medium mt-2">
                {totalQuestions - answeredQuestions} question(s) still unanswered
              </p>
            )}
          </div>
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel 
            disabled={isLoading} 
            className="hover:bg-gray-100 hover:text-black"
          >
            {config.cancelButtonText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isLoading}
            className={confirmButtonClass}
          >
            {confirmButtonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}