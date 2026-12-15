
import { useEffect, useRef, useState } from 'react'
import api from '../../services/api'

const MAX_IMAGES = 10
const MAX_FILE_SIZE = 4 * 1024 * 1024

const ALLOWED_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp'
]

function ProductImageGalleryInput({
    initialImages = [],
    onChange,
    disabled = false
}) {
    const [images, setImages] = useState(initialImages)
    const [pendingFiles, setPendingFiles] = useState([])
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [error, setError] = useState('')

    const fileInputRef = useRef(null)

    // Release temporary preview URLs when the component unmounts.
    const pendingFilesRef = useRef([])

    // Sync internal images state when initialImages prop changes (e.g. form reset or product edit)
    useEffect(() => {
        setImages(initialImages || [])
        if (!initialImages || initialImages.length === 0) {
            setPendingFiles([])
            setError('')
            setProgress(0)
        }
    }, [initialImages])

    useEffect(() => {
        pendingFilesRef.current = pendingFiles
    }, [pendingFiles])

    useEffect(() => {
        return () => {
            pendingFilesRef.current.forEach((item) => {
                URL.revokeObjectURL(item.preview)
            })
        }
    }, [])

    const updateImages = (updatedImages) => {
        setImages(updatedImages)
        onChange?.(updatedImages)
    }

    const handleFileSelection = (event) => {
        const selectedFiles = Array.from(event.target.files || [])

        setError('')

        if (images.length + pendingFiles.length + selectedFiles.length > MAX_IMAGES) {
            setError(`You can upload a maximum of ${MAX_IMAGES} images.`)
            event.target.value = ''
            return
        }

        const validFiles = []

        for (const file of selectedFiles) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                setError('Only JPG, PNG and WebP images are allowed.')
                continue
            }

            if (file.size > MAX_FILE_SIZE) {
                setError(`${file.name} exceeds the 4 MB file-size limit.`)
                continue
            }

            validFiles.push({
                id: crypto.randomUUID(),
                file,
                preview: URL.createObjectURL(file)
            })
        }

        setPendingFiles((previous) => [...previous, ...validFiles])

        // Allow selecting the same file again if needed.
        event.target.value = ''
    }

    const removePendingFile = (id) => {
        const item = pendingFiles.find((file) => file.id === id)

        if (item) {
            URL.revokeObjectURL(item.preview)
        }

        setPendingFiles((previous) =>
            previous.filter((file) => file.id !== id)
        )
    }

    const uploadImages = async () => {
        if (!pendingFiles.length || uploading) return

        setUploading(true)
        setProgress(0)
        setError('')

        const formData = new FormData()

        pendingFiles.forEach(({ file }) => {
            formData.append('images', file)
        })

        try {
            const response = await api.post(
                '/products/admin/upload-images',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    },
                    onUploadProgress: (event) => {
                        if (event.total) {
                            setProgress(
                                Math.round((event.loaded * 100) / event.total)
                            )
                        }
                    }
                }
            )

            const uploadedImages = response.data.images

            const updatedImages = [...images, ...uploadedImages]

            updateImages(updatedImages)

            pendingFiles.forEach((item) => {
                URL.revokeObjectURL(item.preview)
            })

            setPendingFiles([])
            setProgress(100)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Image upload failed. Please try again.'
            )
        } finally {
            setUploading(false)
        }
    }

    const removeImage = (index) => {
        const updatedImages = images.filter((_, i) => i !== index)
        updateImages(updatedImages)
    }

    const moveImage = (fromIndex, toIndex) => {
        if (
            toIndex < 0 ||
            toIndex >= images.length ||
            fromIndex === toIndex
        ) {
            return
        }

        const updatedImages = [...images]
        const [movedImage] = updatedImages.splice(fromIndex, 1)

        updatedImages.splice(toIndex, 0, movedImage)

        updateImages(updatedImages)
    }

    const handleDrop = (event, targetIndex) => {
        event.preventDefault()

        const sourceIndex = Number(
            event.dataTransfer.getData('imageIndex')
        )

        if (!Number.isNaN(sourceIndex)) {
            moveImage(sourceIndex, targetIndex)
        }
    }

    return (
        <div className="space-y-5">

            <div>
                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                        Product Images
                    </h3>

                    <span className="text-xs text-slate-500">
                        {images.length + pendingFiles.length}/{MAX_IMAGES} images
                    </span>
                </div>

                <p className="mt-1 text-xs text-slate-500">
                    JPG, PNG or WebP. Maximum 4 MB per image.
                    The first uploaded image will be the cover image.
                </p>
            </div>

            {/* Uploaded images */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">

                {images.map((image, index) => (
                    <div
                        key={image.publicId || image.url}
                        draggable={!disabled}
                        onDragStart={(event) => {
                            event.dataTransfer.setData('imageIndex', String(index))
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => handleDrop(event, index)}
                        className="relative overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                        <img
                            src={image.url}
                            alt={`Product image ${index + 1}`}
                            className="h-32 w-full object-cover"
                        />

                        {index === 0 && (
                            <span className="absolute left-2 top-2 rounded-md bg-indigo-600 px-2 py-1 text-xs font-medium text-white shadow-sm">
                                Cover
                            </span>
                        )}

                        <div className="flex items-center justify-between gap-2 p-2">
                            <span className="text-xs text-slate-500">
                                Image {index + 1}
                            </span>

                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    disabled={disabled || index === 0}
                                    onClick={() => moveImage(index, index - 1)}
                                    className="rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                                    title="Move left"
                                >
                                    ←
                                </button>

                                <button
                                    type="button"
                                    disabled={disabled || index === images.length - 1}
                                    onClick={() => moveImage(index, index + 1)}
                                    className="rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                                    title="Move right"
                                >
                                    →
                                </button>

                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => removeImage(index)}
                                    className="rounded px-2 py-1 text-xs text-red-600 hover:bg-red-50 disabled:opacity-30"
                                    title="Remove image"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Pending image previews */}
                {pendingFiles.map((item) => (
                    <div
                        key={item.id}
                        className="relative overflow-hidden rounded-xl border border-dashed border-indigo-300 bg-indigo-50/60"
                    >
                        <img
                            src={item.preview}
                            alt="Selected preview"
                            className="h-32 w-full object-cover"
                        />

                        <div className="flex items-center justify-between p-2">
                            <span className="truncate text-xs text-slate-600">
                                Selected
                            </span>

                            <button
                                type="button"
                                disabled={uploading}
                                onClick={() => removePendingFile(item.id)}
                                className="text-xs text-red-600 hover:text-red-800 font-medium"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}

            </div>

            {/* File selection */}
            {images.length + pendingFiles.length < MAX_IMAGES && (
                <button
                    type="button"
                    disabled={disabled || uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full rounded-xl border-2 border-dashed border-slate-300 p-6 text-center transition hover:border-indigo-500 hover:bg-indigo-50/50 disabled:opacity-50"
                >
                    <span className="block text-sm font-medium text-slate-700">
                        + Select Product Images
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                        Select multiple images at once
                    </span>
                </button>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                hidden
                onChange={handleFileSelection}
            />

            {/* Upload progress */}
            {uploading && (
                <div className="space-y-2">
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                            className="h-full rounded-full bg-indigo-600 transition-all"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="text-xs text-slate-500">
                        Uploading images... {progress}%
                    </p>
                </div>
            )}

            {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </p>
            )}

            {pendingFiles.length > 0 && (
                <button
                    type="button"
                    disabled={uploading || disabled}
                    onClick={uploadImages}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 shadow-sm"
                >
                    {uploading ? 'Uploading...' : `Upload ${pendingFiles.length} Image(s)`}
                </button>
            )}

        </div>
    )
}

export default ProductImageGalleryInput
