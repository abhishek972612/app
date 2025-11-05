import { Suspense, useState, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Float, Text3D, Center } from "@react-three/drei";
import "@/App.css";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import * as THREE from "three";
import { Navigation } from "@/components/Navigation";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { TrustedCustomers } from "@/components/TrustedCustomers";
import { Footer } from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Floating geometric shapes representing services
function ServiceModule({ position, color, geometry, label }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.rotation.y += 0.005;
      
      // Glow effect on hover
      if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.15, 1.15, 1.15), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {geometry === "box" && <boxGeometry args={[1.2, 1.2, 1.2]} />}
          {geometry === "sphere" && <sphereGeometry args={[0.7, 32, 32]} />}
          {geometry === "cylinder" && <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />}
          {geometry === "torus" && <torusGeometry args={[0.6, 0.25, 16, 32]} />}
          
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.6 : 0.3}
            transparent
            opacity={0.9}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        
        {/* Wireframe overlay */}
        <mesh position={[0, 0, 0]}>
          {geometry === "box" && <boxGeometry args={[1.2, 1.2, 1.2]} />}
          {geometry === "sphere" && <sphereGeometry args={[0.7, 32, 32]} />}
          {geometry === "cylinder" && <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />}
          {geometry === "torus" && <torusGeometry args={[0.6, 0.25, 16, 32]} />}
          <meshBasicMaterial color={color} wireframe opacity={0.2} transparent />
        </mesh>

        {hovered && label && (
          <Center position={[0, -1.2, 0]}>
            <Text3D
              font="/fonts/Space_Grotesk_Bold.json"
              size={0.15}
              height={0.02}
              curveSegments={12}
            >
              {label}
              <meshStandardMaterial color="#00d1ff" emissive="#00d1ff" emissiveIntensity={0.5} />
            </Text3D>
          </Center>
        )}
      </group>
    </Float>
  );
}

// Connecting lines between modules
function ConnectingLines() {
  const positions = [
    [[-1.5, 0.5, 0], [0, 1, 0]],
    [[0, 1, 0], [1.5, 0.5, 0]],
    [[1.5, 0.5, 0], [0.8, -1, 0]],
    [[0.8, -1, 0], [-0.8, -1, 0]],
    [[-0.8, -1, 0], [-1.5, 0.5, 0]],
  ];

  return (
    <>
      {positions.map((pos, idx) => {
        const points = [new THREE.Vector3(...pos[0]), new THREE.Vector3(...pos[1])];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        
        return (
          <line key={idx} geometry={geometry}>
            <lineBasicMaterial color="#00d1ff" opacity={0.3} transparent linewidth={2} />
          </line>
        );
      })}
    </>
  );
}

// 3D Scene
function Scene({ mousePosition }) {
  const { camera } = useThree();

  useFrame(() => {
    // Parallax effect
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mousePosition.x * 0.5, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mousePosition.y * 0.5 + 1, 0.05);
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#00d1ff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#9b7fff" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#00d1ff" />

      {/* Service Modules */}
      <ServiceModule 
        position={[-1.5, 0.5, 0]} 
        color="#00d1ff" 
        geometry="box" 
        label="Microservices"
      />
      <ServiceModule 
        position={[0, 1, 0]} 
        color="#9b7fff" 
        geometry="sphere" 
        label="Mobile Apps"
      />
      <ServiceModule 
        position={[1.5, 0.5, 0]} 
        color="#00d1ff" 
        geometry="torus" 
        label="Cloud Solutions"
      />
      <ServiceModule 
        position={[0.8, -1, 0]} 
        color="#9b7fff" 
        geometry="cylinder" 
        label="AI & Analytics"
      />
      <ServiceModule 
        position={[-0.8, -1, 0]} 
        color="#00d1ff" 
        geometry="box" 
        label="Web Apps"
      />

      {/* Connecting Lines */}
      <ConnectingLines />

      {/* OrbitControls for manual rotation */}
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}

function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openContactForm = () => {
    setShowContactForm(true);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", company: "", message: "" });
      setShowContactForm(false);
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navigation onContactClick={openContactForm} />
      
      <div id="home" className="hero-container">
        {/* 3D Canvas Background */}
        <div className="canvas-wrapper">
          <Canvas
            camera={{ position: [0, 1, 6], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <Scene mousePosition={mousePosition} />
            </Suspense>
          </Canvas>
        </div>

        {/* Content Overlay */}
        <div className="content-overlay">
          <div className="hero-content">
            <div className="text-section">
              <h1 className="main-heading" data-testid="main-heading">
                Engineering Scalable
                <br />
                <span className="gradient-text">Digital Products</span>
              </h1>
              <p className="subheading" data-testid="subheading">
                Empowering Education, Startups & SMBs with Innovative Technology
              </p>
              <div className="cta-buttons">
                <Button 
                  className="primary-cta" 
                  data-testid="consultation-btn"
                  onClick={openContactForm}
                >
                  Get a Free Consultation
                </Button>
                <Button 
                  variant="outline" 
                  className="secondary-cta"
                  data-testid="case-studies-btn"
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Portfolio
                </Button>
              </div>
            </div>
          </div>

          {/* Floating particles */}
          <div className="particles"></div>
        </div>
      </div>

      {/* All Sections */}
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TrustedCustomers />
      <Footer />

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="contact-form-overlay" data-testid="contact-form-overlay">
          <div className="contact-form-container">
            <button 
              className="close-btn" 
              onClick={() => setShowContactForm(false)}
              data-testid="close-form-btn"
            >
              ✕
            </button>
            <h2 className="form-title">Let's Build Something Great</h2>
            <form onSubmit={handleSubmit} data-testid="contact-form">
              <div className="form-group">
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  data-testid="name-input"
                />
              </div>
              <div className="form-group">
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  data-testid="email-input"
                />
              </div>
              <div className="form-group">
                <Input
                  type="text"
                  name="company"
                  placeholder="Company/Institution Name"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  data-testid="company-input"
                />
              </div>
              <div className="form-group">
                <Textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  data-testid="message-input"
                />
              </div>
              <Button 
                type="submit" 
                className="submit-btn" 
                disabled={isSubmitting}
                data-testid="submit-btn"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      )}

      <Toaster position="top-right" />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Home />
    </div>
  );
}

export default App;