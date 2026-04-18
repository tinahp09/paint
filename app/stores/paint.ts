// stores/paint.ts
import { defineStore } from 'pinia'
import type { Canvas as FabricCanvas } from 'fabric'   // ← Changed here

export const usePaintStore = defineStore('paint', () => {
  const currentTool = ref<'pencil' | 'eraser' | 'rect' | 'circle' | 'line' | 'text'>('pencil')
  const brushColor = ref('#000000')
  const brushSize = ref(5)
  const canvasInstance = ref<FabricCanvas | null>(null)   // ← Use FabricCanvas type

  function setTool(tool: typeof currentTool.value) {
    currentTool.value = tool
    if (!canvasInstance.value) return

    const canvas = canvasInstance.value
    canvas.isDrawingMode = tool === 'pencil' || tool === 'eraser'

    if (tool === 'eraser') {
      const brush = canvas.freeDrawingBrush
      if (brush) brush.color = '#ffffff'
    } else if (tool === 'pencil') {
      const brush = canvas.freeDrawingBrush
      if (brush) brush.color = brushColor.value
    }
  }

  function changeColor(color: string) {
    brushColor.value = color
    if (canvasInstance.value) {
      const brush = canvasInstance.value.freeDrawingBrush
      if (brush) brush.color = color
    }
  }

  function changeBrushSize(size: number) {
    brushSize.value = size
    if (canvasInstance.value) {
      const brush = canvasInstance.value.freeDrawingBrush
      if (brush) brush.width = size
    }
  }

  return {
    currentTool,
    brushColor,
    brushSize,
    canvasInstance,
    setTool,
    changeColor,
    changeBrushSize
  }
})