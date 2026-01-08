import { useSearchParams } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AssessmentDialog } from '@/components/assessment/AssessmentDialog'
import { PanelContainer } from '@/components/panel/Panel'
import { useAssessmentDialog } from '@/lib/hooks/assessment/useAssessmentDialog'
import { AssessmentListTab } from './AssessmentTab'

export default function AssessmentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get("tab") ?? "incomplete"

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value })
  }

  const { selectedId, isDialogOpen, isReadOnly, startAssessment, viewDetails, closeDialog } = useAssessmentDialog()

  return (
    <PanelContainer title="Assessments">

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="incomplete">Incomplete</TabsTrigger>
          <TabsTrigger value="complete">Complete</TabsTrigger>
        </TabsList>

        <TabsContent value="incomplete">
          <AssessmentListTab type="incomplete" onAction={startAssessment} />
        </TabsContent>
        <TabsContent value="complete">
          <AssessmentListTab type="completed" onAction={viewDetails} />
        </TabsContent>
      </Tabs>

      <AssessmentDialog
        assessmentId={selectedId}
        isOpen={isDialogOpen}
        onClose={closeDialog}
        readOnly={isReadOnly}
      />
    </PanelContainer>
  )
}
