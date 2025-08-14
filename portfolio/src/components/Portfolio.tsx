import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Mail, Github, Linkedin } from "lucide-react";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Chitra Devi M
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Computer Science Engineering Student
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* About Me Section */}
        <section className="bg-section-bg rounded-xl p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">About Me</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am a passionate and dedicated Computer Science Engineering student at PSNA College of Engineering and Technology, Dindigul. I have a strong interest in problem-solving, web development, artificial intelligence, and machine learning. I enjoy working on innovative projects, exploring new technologies, and continuously improving my technical skills. With hands-on experience in MERN stack development, data analysis, and AI-powered solutions, I am committed to building impactful and user-friendly applications.
          </p>
        </section>

        {/* Skills and Interests */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Skills Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Skills</CardTitle>
              <CardDescription>Technologies and tools I work with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  "HTML", "CSS", "JavaScript", "Java", "SQL", 
                  "MERN Stack", "AI/ML", "Data Analysis"
                ].map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="bg-skill-accent/10 text-skill-accent border-skill-accent/20 hover:bg-skill-accent/20"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interests Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Interests</CardTitle>
              <CardDescription>What I'm passionate about</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mr-3">1</span>
                  Artificial Intelligence & Machine Learning
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mr-3">2</span>
                  Web Development
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mr-3">3</span>
                  Problem-Solving
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mr-3">4</span>
                  Cybersecurity
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mr-3">5</span>
                  UI/UX Design
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Projects Section */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Smart Mall Navigation System",
                description: "A web application that integrates indoor mapping, real-time navigation, smart recommendations, and crowd/parking management.",
                link: "#",
                tech: ["Web Development", "Navigation", "Maps"]
              },
              {
                title: "Hotel Booking System",
                description: "A hotel reservation platform allowing users to search, book, and manage hotel stays through a web or mobile app.",
                link: "#",
                tech: ["MERN Stack", "Booking", "Database"]
              },
              {
                title: "Sentiment Analysis Dashboard",
                description: "A Power BI dashboard analyzing social media emotions to enhance digital marketing strategies.",
                link: "#",
                tech: ["Power BI", "AI/ML", "Data Analysis"]
              }
            ].map((project, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:border-project-hover/50">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-project-hover transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group-hover:bg-project-hover group-hover:text-white group-hover:border-project-hover transition-all"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-section-bg rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. 
            Feel free to reach out if you'd like to work together!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-primary hover:bg-primary/90">
              <Mail className="w-4 h-4 mr-2" />
              chitradevi.m@example.com
            </Button>
            
            <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground" asChild>
              <a href="https://www.linkedin.com/in/chitradevi-m" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn Profile
              </a>
            </Button>
            
            <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground" asChild>
              <a href="https://github.com/chitradev" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub Profile
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;