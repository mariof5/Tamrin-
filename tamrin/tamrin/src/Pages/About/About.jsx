import React, { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import classes from "./About.module.css";
import LayOut from "../../Componenets/LayOut/LayOut";
import { Link } from "react-router-dom";

// Advanced animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60, rotateX: -30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.6, -0.05, 0.01, 0.99],
    }
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85, rotate: -2 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: { 
      duration: 0.7, 
      ease: "easeOut",
      delay: 0.2
    }
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { 
      staggerChildren: 0.3,
      delayChildren: 0.2 
    },
  },
};

const textReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const floatingAnimation = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 6,
      ease: "easeInOut",
      repeat: Infinity
    }
  }
};

const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      ease: "easeInOut",
      repeat: Infinity
    }
  }
};

// Particle background component
const ParticlesBackground = () => {
  return (
    <div className={classes.particlesContainer}>
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className={classes.particle}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 15 + 5}px`,
            height: `${Math.random() * 15 + 5}px`,
          }}
          animate={{
            y: [0, Math.random() * 100 - 50],
            x: [0, Math.random() * 100 - 50],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

// Animated value card component
const ValueCard = ({ icon, title, description, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });
  
  return (
    <motion.div
      ref={ref}
      className={classes.valueCard}
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        rotateY: 0 
      } : {}}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.2,
        ease: [0.17, 0.67, 0.83, 0.67]
      }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <motion.div 
        className={classes.valueIcon}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {icon}
      </motion.div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

// Service card component
const ServiceCard = ({ icon, title, description, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });
  
  return (
    <motion.div
      ref={ref}
      className={classes.serviceCard}
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        rotateY: 0 
      } : {}}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.2,
        ease: [0.17, 0.67, 0.83, 0.67]
      }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <motion.div 
        className={classes.serviceIcon}
        animate={{ 
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        {icon}
      </motion.div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

function About() {
  const containerRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1.1, 1]);
  
  // Values data for printing company
  const values = [
    { 
      icon: "🖨️", 
      title: "Precision Printing", 
      description: "We deliver crisp, vibrant prints with attention to every detail, ensuring your materials stand out." 
    },
    { 
      icon: "🎨", 
      title: "Creative Excellence", 
      description: "Our design team creates visually stunning advertisements that capture your brand's essence." 
    },
    { 
      icon: "⚡", 
      title: "Fast Turnaround", 
      description: "We understand deadlines and deliver high-quality printing and advertising solutions on time." 
    },
    { 
      icon: "🌱", 
      title: "Sustainable Practices", 
      description: "We use eco-friendly materials and processes to minimize our environmental impact." 
    },
  ];

  // Services data for printing company
  const services = [
    { 
      icon: "📄", 
      title: "Offset Printing", 
      description: "High-volume commercial printing for brochures, catalogs, magazines, and more with exceptional quality." 
    },
    { 
      icon: "📊", 
      title: "Large Format Printing", 
      description: "Banners, posters, billboards, and signage that make a big impact for your business or event." 
    },
    { 
      icon: "🎁", 
      title: "Packaging Printing", 
      description: "Custom packaging solutions that enhance your product presentation and brand recognition." 
    },
    { 
      icon: "👔", 
      title: "Corporate Branding", 
      description: "Business cards, letterheads, and complete brand identity packages that represent your company professionally." 
    },
    { 
      icon: "📱", 
      title: "Digital Advertising", 
      description: "Online ads, social media campaigns, and digital marketing strategies that drive engagement and conversions." 
    },
    { 
      icon: "🛍️", 
      title: "Retail Marketing", 
      description: "Point-of-sale materials, in-store promotions, and displays that boost sales and customer experience." 
    },
  ];

  return (
    <LayOut>
      <motion.div 
        className={classes.aboutContainer}
        ref={containerRef}
        initial="hidden"
        animate="visible"
      >
        {/* Animated background elements */}
        <ParticlesBackground />
        
        <motion.div 
          className={classes.backgroundShape}
          style={{ y: backgroundY }}
        />
        
        {/* Header with scroll-triggered animation */}
        <motion.div className={classes.header}>
          <motion.h1 
            className={classes.title}
            style={{ scale: titleScale }}
            variants={fadeInUp}
          >
            About <span className={classes.highlight}>PrintPro Media</span>
          </motion.h1>
          <motion.div 
            className={classes.titleUnderline}
            initial={{ width: 0 }}
            animate={{ width: "120px" }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
        </motion.div>

        {/* Intro with Image */}
        <motion.div className={classes.introSection} variants={staggerContainer}>
          <motion.div className={classes.introContent} variants={fadeInUp}>
            <motion.h2 variants={textReveal}>
              Your Vision, Perfectly Printed
            </motion.h2>
            <motion.p variants={textReveal}>
              PrintPro Media is a modern printing and advertising company dedicated to bringing 
              your ideas to life with stunning visual impact. We combine cutting-edge technology 
              with creative expertise to deliver exceptional results.
            </motion.p>
            <motion.p variants={textReveal}>
              Founded in 2023, we've quickly established ourselves as a trusted partner for 
              businesses seeking high-quality printing solutions and effective advertising campaigns.
            </motion.p>
            
            <motion.div 
              className={classes.statsContainer}
              variants={staggerContainer}
            >
              {[
                { number: "350+", label: "Print Projects" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "24h", label: "Avg. Turnaround" },
                { number: "50+", label: "Happy Clients" },
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  className={classes.statItem}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.h3 
                    initial={{ number: 0 }}
                    animate={{ number: stat.number.replace('+', '') }}
                    transition={{ duration: 2, delay: i * 0.3 }}
                  >
                    {stat.number}
                  </motion.h3>
                  <p>{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className={classes.introVisual}
            variants={scaleIn}
          >
            <motion.div 
              className={classes.imageContainer}
              whileHover={{ rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                alt="Printing Process"
                className={classes.mainImage}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                onLoad={() => setImageLoaded(true)}
              />
              <motion.div 
                className={classes.imageBorder}
                animate={imageLoaded ? {
                  opacity: [0, 1],
                  scale: [0.8, 1],
                } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
              
              {/* Floating elements around image */}
              <motion.div 
                className={classes.floatingElement1}
                variants={floatingAnimation}
                animate="animate"
              />
              <motion.div 
                className={classes.floatingElement2}
                variants={floatingAnimation}
                animate="animate"
                transition={{ delay: 1 }}
              />
              <motion.div 
                className={classes.floatingElement3}
                variants={pulseAnimation}
                animate="animate"
                transition={{ delay: 2 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mission */}
        <motion.section 
          className={classes.missionSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className={classes.missionContent}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp}>Our Mission</motion.h2>
            <motion.p variants={fadeInUp}>
              To provide exceptional printing and advertising solutions that help businesses 
              communicate effectively and stand out in a competitive marketplace. We combine 
              traditional craftsmanship with modern technology to deliver results that exceed 
              expectations.
            </motion.p>
            
            <motion.div 
              className={classes.missionHighlight}
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </motion.div>
        </motion.section>

        {/* Values */}
        <motion.section 
          className={classes.valuesSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={fadeInUp}>Our Values</motion.h2>
          <motion.p variants={fadeInUp}>
            These principles guide everything we do at PrintPro Media.
          </motion.p> 
          
          <motion.div 
            className={classes.valuesGrid}
            variants={staggerContainer}
          >
            {values.map((value, i) => (
              <ValueCard 
                key={i}
                icon={value.icon}
                title={value.title}
                description={value.description}
                index={i}
              />
            ))}
          </motion.div>
        </motion.section>

        {/* Services */}
        <motion.section 
          className={classes.servicesSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={fadeInUp}>Our Services</motion.h2>
          <motion.p variants={fadeInUp}>
            We offer a comprehensive range of printing and advertising solutions to meet all your needs.
          </motion.p>
          
          <motion.div 
            className={classes.servicesGrid}
            variants={staggerContainer}
          >
            {services.map((service, i) => (
              <ServiceCard 
                key={i}
                icon={service.icon}
                title={service.title}
                description={service.description}
                index={i}
              />
            ))}
          </motion.div>
        </motion.section>

        {/* CTA Section */}
        <motion.section 
          className={classes.ctaSection}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.h2 variants={textReveal}>
            Ready to bring your ideas to life?
          </motion.h2>
          <motion.p variants={textReveal}>
            Get in touch with us today for a free consultation and quote.
          </motion.p>
          <Link to="/contact">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(40, 147, 235, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Get a Quote
            </motion.button>
          </Link>
        </motion.section>
      </motion.div>
    </LayOut>
  );
}

export default About;