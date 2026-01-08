"use client"

import { CldUploadWidget } from "next-cloudinary"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ImagePlus, Trash } from "lucide-react"
import Image from "next/image"

interface ImageUploadProps {
  disabled?: boolean
  onChange: (value: string) => void
  onRemove?: (value: string) => void
  value: string | string[]
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  disabled,
  onChange,
  onRemove,
  value
}) => {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // ✅ FIXED: safe Cloudinary result handling
  const handleUpload = (result: any) => {
    const url =
      result?.info?.secure_url ||
      result?.secure_url ||
      result?.url

    if (url) {
      onChange(url)
    }
  }

  if (!isMounted) {
    return null
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        {value && typeof value === "string" && (
          <div className="relative w-[200px] h-[200px] rounded-md overflow-hidden">
            <div className="z-10 absolute top-2 right-2">
              <Button
                type="button"
                onClick={() => {
                  if (onRemove) {
                    onRemove(value)
                  } else {
                    onChange("")
                  }
                }}
                variant="destructive"
                size="sm"
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
            <Image
              fill
              className="object-cover"
              alt="Image"
              src={value}
              unoptimized
            />
          </div>
        )}
      </div>

      {/* ✅ FIXED: correct widget usage */}
      <CldUploadWidget
        uploadPreset={process.env.NEXT_PUBLIC_UPLOAD_PRESET}
        onUpload={handleUpload}
      >
        {({ widget }) => (
          <Button
            type="button"
            variant="secondary"
            disabled={disabled}
            onClick={() => {
              widget?.open()
            }}
          >
            <ImagePlus className="h-4 w-4 mr-2" />
            Upload an Image
          </Button>
        )}
      </CldUploadWidget>
    </div>
  )
}

export default ImageUpload
