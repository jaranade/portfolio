import { Badge } from "@/components/ui/badge"
import MeteorCard from "@/components/MeteorCard"

const projects = [
  {
    title: "Health Care Chatbot",
    description: "An interactive chatbot using Python's Tkinter for symptom analysis and disease prediction.",
    tags: ["Python", "Machine Learning", "NLP", "Tkinter"],
  },
  {
    title: "Pothole Detection Using YOLO",
    description: "Real-time computer vision system to detect and localize potholes using YOLOv4.",
    tags: ["Computer Vision", "YOLO", "Python", "TensorFlow"],
  },
  {
    title: "Deep Fake Detection System",
    description: "Deep learning model with CNNs and GANs for detecting deepfake images and videos.",
    tags: ["Deep Learning", "GANs", "CNNs", "Image Processing"],
  },
  {
    title: "ARUco Marker Detection",
    description: "Real-time ARUco marker detection and tracking system using OpenCV.",
    tags: ["OpenCV", "YOLO", "RCNN", "Computer Vision"],
  },
  {
    title: "Portfolio Website",
    description: "A portfolio website using Next.js, Tailwind CSS, and JavaScript.",
    tags: ["Next.js", "Tailwind CSS", "JavaScript", "Figma"],
  },
]

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-2xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Featured Projects</h1>
        <p className="text-muted-foreground">
          A collection of my work in software development, machine learning, and computer vision
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <MeteorCard
            key={index}
            title={project.title}
            description={project.description}
          >
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tagIndex) => (
                <Badge key={tagIndex} variant="secondary" className="bg-primary/10 text-primary">
                  {tag}
                </Badge>
              ))}
            </div>
          </MeteorCard>
        ))}
      </div>
    </div>
  )
}