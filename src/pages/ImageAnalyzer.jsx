import React, { useRef, useState } from 'react'
import {
  ImageIcon,
  UploadCloud,
  Wand2,
  RotateCcw,
  Sun,
  Contrast,
  Focus,
  Layers,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Download,
  FileImage,
  Trash2,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import ScoreRing from '../components/ui/ScoreRing.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import Badge from '../components/ui/Badge.jsx'
import { SkeletonCard } from '../components/ui/Skeleton.jsx'
import { generateImageReport } from '../utils/imageEngine.js'
import { useToast } from '../hooks/useToast.jsx'

export default function ImageAnalyzer() {
  const { showToast } = useToast()
  const fileInputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [fileMeta, setFileMeta] = useState(null)
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please upload a valid image file.', 'error')
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setFileMeta({ name: file.name, size: file.size, width: img.width, height: img.height })
    }
    img.src = url
    setPreview(url)
    setReport(null)
  }

  const onInputChange = (e) => handleFile(e.target.files?.[0])

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  const handleAnalyze = () => {
    if (!fileMeta) {
      showToast('Upload a product image first.', 'error')
      return
    }
    setLoading(true)
    setReport(null)
    setTimeout(() => {
      const result = generateImageReport(fileMeta)
      setReport(result)
      setLoading(false)
      showToast('Image analysis completed successfully.', 'success')
    }, 1500)
  }

  const handleReset = () => {
    setPreview(null)
    setFileMeta(null)
    setReport(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    showToast('Analyzer has been reset.', 'info')
  }

  return (
    <div className="animate-fadeUp">
      <PageHeader
        eyebrow={
          <>
            <Wand2 className="h-3 w-3" /> AI Visual Inspection
          </>
        }
        title="AI Image Analyzer"
        description="Upload a product photo to get a marketplace-readiness score, quality breakdown, and AI improvement suggestions."
        icon={ImageIcon}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upload card */}
        <Card className="h-fit lg:col-span-1">
          <h3 className="mb-5 font-display text-base font-semibold text-white">Upload Product Image</h3>

          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 ${
              dragOver ? 'border-primary bg-primary/5' : 'border-white/10 bg-white/[0.02] hover:border-primary/40 hover:bg-white/[0.03]'
            }`}
          >
            {preview ? (
              <div className="w-full">
                <img src={preview} alt="Product preview" className="mx-auto max-h-48 rounded-xl object-contain shadow-lg" />
                <p className="mt-3 truncate text-xs font-medium text-gray-300">{fileMeta?.name}</p>
                <p className="text-[11px] text-gray-500">
                  {fileMeta ? `${fileMeta.width} x ${fileMeta.height}px` : ''}
                </p>
              </div>
            ) : (
              <>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-light transition-transform duration-200 group-hover:scale-105">
                  <UploadCloud className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-gray-200">Drag & drop your image here</p>
                <p className="mt-1 text-xs text-gray-500">or click to browse — PNG, JPG up to 10MB</p>
              </>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={onInputChange} className="hidden" />
          </div>

          <div className="mt-5 flex gap-3">
            <Button onClick={handleAnalyze} loading={loading} icon={Wand2} className="flex-1">
              {loading ? 'Analyzing...' : 'Analyze Image'}
            </Button>
            <Button variant="ghost" icon={preview ? Trash2 : RotateCcw} onClick={handleReset}>
              Reset
            </Button>
          </div>

          <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-gray-300">
              <FileImage className="h-3.5 w-3.5 text-primary-light" /> Best practices
            </p>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-gray-500">
              <li>Use a pure white background for primary images</li>
              <li>Minimum resolution of 2000 x 2000px</li>
              <li>Product should fill 85% of the frame</li>
            </ul>
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-6 lg:col-span-2">
          {loading && (
            <div className="space-y-6">
              <div className="skeleton h-40" />
              <SkeletonCard lines={4} />
            </div>
          )}

          {!loading && !report && (
            <Card className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-light">
                <ImageIcon className="h-6 w-6" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">No report yet</h4>
              <p className="mt-1.5 max-w-xs text-sm text-gray-500">Upload a product photo and run analysis to see a full quality report.</p>
            </Card>
          )}

          {!loading && report && (
            <div className="space-y-6 animate-fadeUp">
              {/* Score overview */}
              <Card className="relative overflow-hidden">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
                <div className="relative flex flex-col items-center gap-8 sm:flex-row sm:justify-around">
                  <ScoreRing value={report.marketplaceReadyScore} size={112} label="Marketplace Ready" sublabel="score" />
                  <ScoreRing value={report.imageQualityScore} size={112} label="Image Quality" sublabel="score" />
                  <div className="flex flex-col items-center gap-2">
                    {report.whiteBackground ? (
                      <Badge variant="success" icon={CheckCircle2}>
                        White Background Detected
                      </Badge>
                    ) : (
                      <Badge variant="danger" icon={XCircle}>
                        Non-White Background
                      </Badge>
                    )}
                    <Badge variant="neutral">{report.resolution}</Badge>
                  </div>
                </div>
              </Card>

              {/* Detailed metrics */}
              <Card>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-white">Quality Breakdown</h3>
                  <Button
                    variant="ghost"
                    icon={Download}
                    onClick={() => showToast('Report exported as PDF (demo).', 'success')}
                    className="!px-3 !py-1.5 text-xs"
                  >
                    Export Report
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  <ProgressBar label="Resolution Score" sublabel={`${report.resolutionScore}/100`} value={report.resolutionScore} icon={Layers} />
                  <ProgressBar
                    label="Background Quality"
                    sublabel={`${report.backgroundQuality}/100`}
                    value={report.backgroundQuality}
                    color={report.backgroundQuality > 75 ? 'success' : 'warning'}
                  />
                  <ProgressBar
                    label="Brightness"
                    sublabel={`${report.brightness}/100`}
                    value={report.brightness}
                    color={report.brightness > 70 ? 'success' : 'warning'}
                  />
                  <ProgressBar
                    label="Contrast"
                    sublabel={`${report.contrast}/100`}
                    value={report.contrast}
                    color={report.contrast > 65 ? 'success' : 'warning'}
                  />
                  <ProgressBar
                    label="Sharpness"
                    sublabel={`${report.sharpness}/100`}
                    value={report.sharpness}
                    color={report.sharpness > 70 ? 'success' : 'warning'}
                  />
                  <ProgressBar
                    label="Overall Image Quality"
                    sublabel={`${report.imageQualityScore}/100`}
                    value={report.imageQualityScore}
                    color="primary"
                  />
                </div>
              </Card>

              {/* Icon stat row */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <IconStat icon={Sun} label="Brightness" value={report.brightness} />
                <IconStat icon={Contrast} label="Contrast" value={report.contrast} />
                <IconStat icon={Focus} label="Sharpness" value={report.sharpness} />
                <IconStat icon={Layers} label="Background" value={report.backgroundQuality} />
              </div>

              {/* AI suggestions */}
              <Card>
                <div className="mb-4 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-warning" />
                  <h3 className="font-display text-base font-semibold text-white">AI Improvement Suggestions</h3>
                </div>
                <ul className="space-y-3">
                  {report.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary-light">
                        {i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-gray-300">{s}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function IconStat({ icon: Icon, label, value }) {
  const color = value > 75 ? 'text-green-400 bg-success/10' : value > 55 ? 'text-amber-400 bg-warning/10' : 'text-red-400 bg-danger/10'
  return (
    <Card className="!p-4 text-center">
      <div className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
        <Icon className="h-4.5 w-4.5" />
      </div>
      <p className="font-display text-lg font-bold text-white">{value}</p>
      <p className="text-[11px] text-gray-500">{label}</p>
    </Card>
  )
}
