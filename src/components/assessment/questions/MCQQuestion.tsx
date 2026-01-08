import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import type { ApiQuestion, ApiMCQOption } from '@/lib/types/assessment.types'

interface MCQQuestionProps {
  question: ApiQuestion
  selectedOptionId?: number
  onChange: (optionId: number, label: string) => void
  readOnly?: boolean
}

export function MCQQuestion({
  question,
  selectedOptionId,
  onChange,
  readOnly = false
}: MCQQuestionProps) {
  // Sort options alphabetically by label (A, B, C, D)
  const sortedOptions = [...(question.options || [])].sort((a, b) => 
    a.label.localeCompare(b.label)
  )

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-base font-semibold">
          {question.question}
        </Label>
        
        <p className="text-sm text-gray-500">
          Select one option
        </p>
      </div>

      <RadioGroup
        value={selectedOptionId?.toString()}
        onValueChange={(value) => {
          const option = question.options?.find(opt => opt.optionId === parseInt(value))
          if (option) {
            onChange(option.optionId, option.label)
          }
        }}
        disabled={readOnly}
        className="space-y-3"
      >
        {sortedOptions.map((option: ApiMCQOption) => (
          <div
            key={option.optionId}
            className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <RadioGroupItem 
              value={option.optionId.toString()} 
              id={`option-${option.optionId}`}
              disabled={readOnly}
            />
            <Label
              htmlFor={`option-${option.optionId}`}
              className="flex-1 cursor-pointer text-sm font-normal"
            >
              <span className="font-semibold mr-2">{option.label}.</span>
              {option.text}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {readOnly && !selectedOptionId && (
        <p className="text-sm text-gray-500 italic">
          No option selected
        </p>
      )}
    </div>
  )
}
