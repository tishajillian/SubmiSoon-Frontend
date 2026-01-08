import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../store"
import { clearAssessmentState, setIsDialogOpen, setIsReadOnly, setSelectedId } from "../../store/assessment/assessmentSlice"

export function useAssessmentDialog() {
  const dispatch = useDispatch()
  const selectedId = useSelector((state: RootState) => state.assessment.selectedId)
  const isDialogOpen = useSelector((state: RootState) => state.assessment.isDialogOpen)
  const isReadOnly = useSelector((state: RootState) => state.assessment.isReadOnly)

  const startAssessment = (id: string) => {
    dispatch(setSelectedId(id))
    dispatch(setIsReadOnly(false))
    dispatch(setIsDialogOpen(true))
  }

  const viewDetails = (id: string) => {
    dispatch(setSelectedId(id))
    dispatch(setIsReadOnly(true))
    dispatch(setIsDialogOpen(true))
  }

  const closeDialog = () => {
    dispatch(clearAssessmentState())
  }

  return {
    selectedId,
    isDialogOpen,
    isReadOnly,
    startAssessment,
    viewDetails,
    closeDialog
  }
}
