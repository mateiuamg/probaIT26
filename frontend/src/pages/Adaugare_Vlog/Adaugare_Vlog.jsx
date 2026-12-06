import "./Adaugare_Vlog.css"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

const API_BASE_URL = "http://localhost:5500/api"

function getStoredUserId() {
  try {
    const raw =
      localStorage.getItem("user") || localStorage.getItem("currentUser")
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.id || parsed?._id || null
  } catch {
    return null
  }
}

export default function Adaugare_Vlog() {
  const navigate = useNavigate()
  const location = useLocation()
  const fileInputRef = useRef(null)

  const [videoName, setVideoName] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState("")
  const [videoFile, setVideoFile] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const userId = location.state?.userId || getStoredUserId()

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null
    setVideoFile(file)
    if (file && !videoName.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, "")
      setVideoName(cleanName)
    }
  }

  const handlePostVlog = async () => {
    setErrorMessage("")

    if (!userId) {
      setErrorMessage("Nu ești autentificat. Intră în cont înainte de a posta.")
      return
    }

    if (!videoName.trim()) {
      setErrorMessage("Completează numele videoclipului.")
      return
    }

    const parsedTags = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("userId", userId)
      formData.append("title", videoName.trim())
      formData.append("description", description.trim())
      formData.append("tags", JSON.stringify(parsedTags))
      if (videoFile) {
        formData.append("video", videoFile)
      }

      const response = await fetch(`${API_BASE_URL}/vlogs`, {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.message || "Nu s-a putut posta vlogul.")
        return
      }

      navigate("/profile")
    } catch (error) {
      console.error("Eroare la postarea vlogului:", error)
      setErrorMessage("Nu m-am putut conecta la server.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page-background">
      <img src={turtleImage} className="turtle" alt="" />
      <img src={shadowImage} className="shadow" alt="" />
      <img src={selfieStickImage} className="selfie-stick" alt="" />

      <div className="vlog-modal-backdrop">
        <div className="vlog-modal-card">
          <div className="vlog-form-layout">
            <div
              className="vlog-upload-box"
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  fileInputRef.current?.click()
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              <span className="vlog-upload-pill">
                <span className="vlog-clip-icon">📎</span>
                <span>{videoFile ? videoFile.name : "Upload video"}</span>
              </span>
            </div>

            <div className="vlog-fields-col">
              <div className="vlog-field">
                <label className="vlog-label">Video name:</label>
                <input
                  type="text"
                  className="vlog-text-box"
                  value={videoName}
                  onChange={(e) => setVideoName(e.target.value)}
                />
              </div>

              <div className="vlog-field">
                <label className="vlog-label">Description:</label>
                <input
                  type="text"
                  className="vlog-text-box"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="vlog-field">
                <label className="vlog-label">Tags:</label>
                <input
                  type="text"
                  className="vlog-text-box"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>

              {errorMessage && (
                <p style={{ color: "red", marginTop: "4px" }}>
                  {errorMessage}
                </p>
              )}

              <button
                type="button"
                className="vlog-submit-btn"
                disabled={isSubmitting}
                onClick={handlePostVlog}
              >
                {isSubmitting ? "Posting..." : "Post vlog"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}