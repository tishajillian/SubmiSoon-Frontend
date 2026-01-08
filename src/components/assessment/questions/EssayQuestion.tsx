import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { ApiQuestion } from '@/lib/types/assessment.types'
import { useState, useEffect } from 'react'

interface EssayQuestionProps {
  question: ApiQuestion
  answer?: string
  onChange: (answer: string) => void
  readOnly?: boolean
}

export function EssayQuestion({
  question,
  answer = '',
  onChange,
  readOnly = false
}: EssayQuestionProps) {
  const [text, setText] = useState(answer)
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  useEffect(() => {
    setText(answer)
  }, [answer])

  const handleChange = (value: string) => {
    setText(value)
    onChange(value)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-base font-semibold">
          {question.question}
        </Label>
      </div>

      <div className="space-y-2">
        <Textarea
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          disabled={readOnly}
          placeholder={readOnly ? 'No answer provided' : 'Type your answer here...'}
          className="min-h-[200px] resize-y"
        />
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            Word count: {wordCount}
          </span>
        </div>
      </div>
    </div>
  )
}
