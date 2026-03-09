import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Star,
  Clock,
  Users,
  BarChart3,
  PlayCircle,
  CheckCircle,
  ArrowLeft,
  Download,
  Award,
} from 'lucide-react'
import courses from '../data/courses.js'
import quizData from '../data/quizData.js'

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courses.find((c) => c.id === Number(id))
  const [isCompleted, setIsCompleted] = useState(false)
  const [studentName, setStudentName] = useState('John Doe')
  const [showCertificate, setShowCertificate] = useState(false)

  // Check if course is completed (simulate based on localStorage or quiz completion)
  useEffect(() => {
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]')
    const quizCompleted = JSON.parse(localStorage.getItem(`quizCompleted_${course?.category?.toLowerCase().replace(' ', '-')}`) || 'false')
    setIsCompleted(completedCourses.includes(Number(id)) || quizCompleted)
  }, [id, course])

  if (!course) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Course Not Found</h2>
        <p className="mt-2 text-gray-500">The course you are looking for does not exist.</p>
        <Link to="/courses" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700">
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
      </div>
    )
  }

  // Course-based PDF mapping
  const coursePdfs = {
    1: 'introduction-to-python.pdf',
    2: 'web-development-bootcamp.pdf',
    3: 'data-science-fundamentals.pdf',
    4: 'ui-ux-design-principles.pdf',
    5: 'machine-learning-basics.pdf',
    6: 'digital-marketing-essentials.pdf',
    7: 'mobile-app-development.pdf',
    8: 'cybersecurity-fundamentals.pdf'
  }

  const downloadReadingMaterial = () => {
    const pdfFile = coursePdfs[course.id] || 'course-material.pdf'
    // Create download link for the PDF file
    const link = document.createElement('a')
    link.href = `/${pdfFile}`
    link.download = pdfFile
    link.click()
    alert(`Downloading reading material: ${pdfFile}`)
  }

  const generateCertificate = () => {
    const completionDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    // Create certificate HTML
    const certificateHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Certificate of Completion</title>
        <style>
          body {
            font-family: 'Times New Roman', serif;
            margin: 0;
            padding: 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .certificate {
            background: white;
            padding: 60px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            text-align: center;
            max-width: 800px;
            width: 100%;
            position: relative;
            border: 10px solid #2c3e50;
          }
          .certificate::before {
            content: '';
            position: absolute;
            top: -10px;
            left: -10px;
            right: -10px;
            bottom: -10px;
            background: linear-gradient(45deg, gold, #ffd700);
            border-radius: 25px;
            z-index: -1;
          }
          .header {
            font-size: 48px;
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 2px;
          }
          .subtitle {
            font-size: 24px;
            color: #7f8c8d;
            margin-bottom: 40px;
          }
          .recipient {
            font-size: 36px;
            font-weight: bold;
            color: #2c3e50;
            margin: 30px 0;
            text-transform: uppercase;
          }
          .course-title {
            font-size: 28px;
            color: #3498db;
            margin: 20px 0;
            font-style: italic;
          }
          .completion-text {
            font-size: 18px;
            color: #34495e;
            margin: 30px 0;
            line-height: 1.6;
          }
          .date {
            font-size: 20px;
            color: #2c3e50;
            margin-top: 40px;
            font-weight: bold;
          }
          .signature {
            margin-top: 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .signature-line {
            border-top: 2px solid #2c3e50;
            width: 200px;
            margin-top: 40px;
          }
          .signature-text {
            font-size: 14px;
            color: #7f8c8d;
            margin-top: 10px;
          }
          .seal {
            position: absolute;
            top: 50px;
            right: 50px;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: radial-gradient(circle, #ffd700, #ffed4e);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: bold;
            color: #2c3e50;
            border: 3px solid #f39c12;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="seal">LearnHub</div>
          <div class="header">Certificate of Completion</div>
          <div class="subtitle">This certifies that</div>
          <div class="recipient">${studentName}</div>
          <div class="completion-text">has successfully completed the course</div>
          <div class="course-title">"${course.title}"</div>
          <div class="completion-text">
            with outstanding performance and dedication to learning.
            This certificate is awarded in recognition of their commitment
            to professional development and mastery of the subject matter.
          </div>
          <div class="date">Completed on ${completionDate}</div>
          <div class="signature">
            <div>
              <div class="signature-line"></div>
              <div class="signature-text">Instructor Signature</div>
            </div>
            <div>
              <div class="signature-line"></div>
              <div class="signature-text">Director Signature</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    // Open certificate in new window
    const certificateWindow = window.open('', '_blank')
    certificateWindow.document.write(certificateHTML)
    certificateWindow.document.close()

    // Add download button to the certificate window
    const downloadBtn = certificateWindow.document.createElement('button')
    downloadBtn.innerHTML = 'Download as PDF'
    downloadBtn.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 10px 20px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 14px;
    `
    downloadBtn.onclick = () => {
      certificateWindow.print()
    }
    certificateWindow.document.body.appendChild(downloadBtn)
  }

  const markAsCompleted = () => {
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]')
    if (!completedCourses.includes(course.id)) {
      completedCourses.push(course.id)
      localStorage.setItem('completedCourses', JSON.stringify(completedCourses))
      setIsCompleted(true)
    }
  }

  return (
    <div>
      {/* Course Header */}
      <section className="bg-gray-900 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <div className="grid items-start gap-8 lg:grid-cols-3">
            {/* Info */}
            <div className="lg:col-span-2">
              <span className="inline-block rounded-full bg-blue-600/20 px-3 py-1 text-xs font-medium text-blue-300">
                {course.category}
              </span>
              <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-4 leading-relaxed text-gray-400">
                {course.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-white">{course.rating}</span>
                  <span>({course.students?.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4" />
                  <span>{course.level}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <PlayCircle className="h-4 w-4" />
                  <span>{course.lessons.length} lessons</span>
                </div>
              </div>
            </div>

            {/* Price Card */}
            <div className="rounded-xl border border-gray-700 bg-gray-800 p-6">
              <img
                src={course.image}
                alt={course.title}
                className="w-full rounded-lg object-cover"
                crossOrigin="anonymous"
              />
              <div className="mt-5">
                <span className="text-3xl font-bold text-white">{'₹'}{course.price}</span>
              </div>
              <Link
                to={`/payment/${course.id}`}
                className="mt-5 block w-full rounded-xl bg-blue-600 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Enroll Now
              </Link>

              {/* Quiz Link */}
              <Link
                to={`/quiz/${course.category.toLowerCase().replace(' ', '-')}`}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 py-3.5 text-sm font-semibold text-green-300 transition-colors hover:bg-green-500/20"
              >
                <PlayCircle className="h-4 w-4" />
                Take Quiz
              </Link>

              {/* Reading Material Button */}
              <button
                onClick={downloadReadingMaterial}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-600 bg-gray-700 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gray-600"
              >
                <Download className="h-4 w-4" />
                Download Reading Material
              </button>

              {/* Certificate Button */}
              <button
                onClick={isCompleted ? generateCertificate : () => alert('Complete the course or quiz first to download certificate')}
                disabled={!isCompleted}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border py-3.5 text-sm font-semibold transition-colors ${
                  isCompleted
                    ? 'border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                    : 'border-gray-600 bg-gray-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Award className="h-4 w-4" />
                Download Certificate
              </button>

              {/* Mark as Completed (for demo) */}
              {!isCompleted && (
                <button
                  onClick={markAsCompleted}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 py-3.5 text-sm font-semibold text-purple-300 transition-colors hover:bg-purple-500/20"
                >
                  <CheckCircle className="h-4 w-4" />
                  Mark as Completed
                </button>
              )}

              <ul className="mt-5 flex flex-col gap-2.5 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Full lifetime access
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Certificate of completion
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Downloadable resources
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Syllabus */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Course Syllabus</h2>
              <p className="mt-2 text-gray-500">{course.lessons.length} lessons to master this subject.</p>
              <div className="mt-6 flex flex-col gap-3">
                {course.lessons.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 transition-colors hover:bg-gray-50"
                  >
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-semibold text-blue-600">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{lesson}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Instructor */}
          <div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">Instructor</h3>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{course.instructor}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{course.rating} rating</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {course.instructorBio}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <Users className="h-4 w-4" />
                <span>{course.students?.toLocaleString()} students</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CourseDetails
