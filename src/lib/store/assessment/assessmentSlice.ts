import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    selectedId: null,
    isDialogOpen: false,
    isReadOnly: false,
}

const assessmentSlice = createSlice({
    name: "assessment",
    initialState,
    reducers: {
        setSelectedId(state, action) {
            state.selectedId = action.payload
        },
        setIsDialogOpen(state, action) {
            state.isDialogOpen = action.payload
        },
        setIsReadOnly(state, action) {
            state.isReadOnly = action.payload
        },
        clearAssessmentState(state) {
            state.selectedId = null
            state.isDialogOpen = false
            state.isReadOnly = false
        }
    }
})

export const { setSelectedId, setIsDialogOpen, setIsReadOnly, clearAssessmentState } = assessmentSlice.actions
export default assessmentSlice.reducer
