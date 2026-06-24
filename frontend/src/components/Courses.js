import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PublicHeader from './PublicHeader';
import PublicFooter from './PublicFooter';

const COURSES = [
  {
    id: 'python',
    emoji: '🐍',
    title: 'Python Full Course',
    subtitle: 'Complete Python from Scratch',
    duration: '1 Month',
    price: 499,
    originalPrice: 2999,
    tag: 'BESTSELLER',
    tagColor: '#10B981',
    color: '#3B82F6',
    glow: 'rgba(59,130,246,0.3)',
    schedule: 'Live classes every night + recordings available anytime',
    topics: ['Python Basics & Syntax', 'OOP Concepts', 'File Handling & Modules', 'Libraries: NumPy, Pandas', 'Mini Projects & Assignments', 'Interview Q&A Sessions'],
    instructor: 'Industry Expert',
    students: '3,200+',
    rating: 4.9,
    badge: '🔥 Most Popular',
  },
  {
    id: 'data-analytics',
    emoji: '📊',
    title: 'Data Analytics',
    subtitle: 'From Data to Decisions',
    duration: '6 Weeks',
    price: 699,
    originalPrice: 3999,
    tag: 'NEW',
    tagColor: '#8B5CF6',
    color: '#8B5CF6',
    glow: 'rgba(139,92,246,0.3)',
    schedule: 'Live classes every night + recordings available anytime',
    topics: ['Excel & Google Sheets Mastery', 'SQL for Data Analysis', 'Python with Pandas & Matplotlib', 'Power BI / Tableau Dashboards', 'Real-world Case Studies', 'Capstone Project'],
    instructor: 'Industry Expert',
    students: '1,800+',
    rating: 4.8,
    badge: '📊 High Demand',
  },
  {
    id: 'java',
    emoji: '☕',
    title: 'Java Programming',
    subtitle: 'Core Java to Advanced',
    duration: '6 Weeks',
    price: 599,
    originalPrice: 3499,
    tag: 'POPULAR',
    tagColor: '#F59E0B',
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.3)',
    schedule: 'Live classes every night + recordings available anytime',
    topics: ['Core Java & OOP', 'Collections & Generics', 'Exception Handling', 'JDBC & Database Connectivity', 'Spring Boot Intro', 'Placement-focused DSA in Java'],
    instructor: 'Industry Expert',
    students: '2,100+',
    rating: 4.8,
    badge: '💼 Job-Ready',
  },
  {
    id: 'machine-learning',
    emoji: '🤖',
    title: 'Machine Learning',
    subtitle: 'AI/ML Theory to Deployment',
    duration: '8 Weeks',
    price: 899,
    originalPrice: 5999,
    tag: 'ADVANCED',
    tagColor: '#EF4444',
    color: '#EF4444',
    glow: 'rgba(239,68,68,0.3)',
    schedule: 'Live classes every night + recordings available anytime',
    topics: ['Math for ML: Linear Algebra & Stats', 'Supervised & Unsupervised Learning', 'Scikit-Learn & TensorFlow', 'Neural Networks & Deep Learning', 'Model Deployment with Flask', 'End-to-End ML Project'],
    instructor: 'Industry Expert',
    students: '1,200+',
    rating: 4.9,
    badge: '🚀 Career Booster',
  },
  {
    id: 'web-development',
    emoji: '🌐',
    title: 'Web Development',
    subtitle: 'Full Stack: HTML to React',
    duration: '6 Weeks',
    price: 699,
    originalPrice: 3999,
    tag: 'HOT',
    tagColor: '#EC4899',
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.3)',
    schedule: 'Live classes every night + recordings available anytime',
    topics: ['HTML5, CSS3 & Responsive Design', 'JavaScript ES6+', 'React.js Fundamentals', 'Node.js & Express Backend', 'MongoDB & REST APIs', 'Deploy Your Portfolio Site'],
    instructor: 'Industry Expert',
    students: '2,500+',
    rating: 4.9,
    badge: '🌐 Portfolio Ready',
  },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ color: s <= Math.floor(rating) ? '#FBBF24' : s - 0.5 <= rating ? '#FBBF24' : '#374151', fontSize: '0.85rem' }}>★</span>
      ))}
      <span style={{ color: '#FBBF24', fontWeight: 700, fontSize: '0.85rem', marginLeft: 2 }}>{rating}</span>
    </div>
  );
}

function CourseCard({ course, onEnroll }) {
  const [hovered, setHovered] = useState(false);
  const discount = Math.round((1 - course.price / course.originalPrice) * 100);

  return (
    <div
      className="course-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'rgba(15,23,42,0.85)',
        border: `1px solid ${hovered ? course.color : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 20,
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.34,1.2,0.64,1)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? `0 24px 64px ${course.glow}` : '0 4px 24px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Top colored bar */}
      <div style={{ height: 4, background: `linear-gradient(90deg, ${course.color}, ${course.color}88)` }} />

      {/* Tag badge */}
      <div style={{
        position: 'absolute', top: 20, right: 16,
        background: course.tagColor, color: 'white',
        fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.06em',
        padding: '4px 10px', borderRadius: 99,
      }}>
        {course.tag}
      </div>

      <div style={{ padding: '24px 24px 0' }}>
        {/* Emoji + Title */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 12 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14, flexShrink: 0,
            background: `linear-gradient(135deg, ${course.color}22, ${course.color}44)`,
            border: `1px solid ${course.color}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.6rem',
          }}>
            {course.emoji}
          </div>
          <div>
            <h3 style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontSize: '1.15rem', fontWeight: 800, color: 'white', lineHeight: 1.2 }}>
              {course.title}
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>{course.subtitle}</p>
          </div>
        </div>

        {/* Badge + Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <span style={{ fontSize: '0.75rem', color: course.color, fontWeight: 600 }}>{course.badge}</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
          <StarRating rating={course.rating} />
          <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>({course.students})</span>
        </div>

        {/* Topics */}
        <div style={{ marginBottom: 16 }}>
          {course.topics.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', background: `${course.color}22`, border: `1px solid ${course.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: course.color, fontSize: '0.55rem' }}>✓</span>
              </div>
              <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>{t}</span>
            </div>
          ))}
        </div>

        {/* Schedule pill */}
        <div style={{
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 10, padding: '10px 14px', marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ fontSize: '0.9rem' }}>🕐</span>
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>{course.schedule}</span>
        </div>
      </div>

      {/* Pricing + CTA */}
      <div style={{ padding: '0 24px 24px', marginTop: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.7rem', fontWeight: 900, color: 'white' }}>
                ₹{course.price}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{course.originalPrice}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
              {discount}% off · {course.duration} course
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Duration</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>{course.duration}</div>
          </div>
        </div>

        <button
          onClick={() => onEnroll(course)}
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${course.color}, ${course.color}cc)`,
            color: 'white', border: 'none', cursor: 'pointer',
            padding: '14px', borderRadius: 12,
            fontSize: '0.95rem', fontWeight: 700,
            fontFamily: "'Outfit', sans-serif",
            boxShadow: `0 6px 24px ${course.glow}`,
            transition: 'all 0.2s ease',
            letterSpacing: '0.01em',
          }}
          onMouseEnter={e => { e.target.style.opacity = '0.88'; e.target.style.transform = 'scale(1.02)'; }}
          onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'scale(1)'; }}
        >
          Enroll Now — ₹{course.price} →
        </button>
      </div>
    </div>
  );
}

function EnrollModal({ course, onClose }) {
  if (!course) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)', zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(145deg, #0F172A, #1E293B)',
          border: `1px solid ${course.color}44`,
          borderRadius: 24, padding: '36px',
          maxWidth: 460, width: '100%',
          boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${course.color}22`,
          animation: 'modalPop 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>{course.emoji}</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
            Enroll in {course.title}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 8, fontSize: '0.9rem' }}>
            You're one step away from starting your journey!
          </p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: '16px 20px', marginBottom: 20 }}>
          {[
            ['💰 Course Fee', `₹${course.price} (was ₹${course.originalPrice})`],
            ['📅 Duration', course.duration],
            ['🕐 Schedule', 'Live night classes + anytime recordings'],
            ['📜 Certificate', 'Yes, on completion'],
            ['🌍 Available for', 'All students across India'],
          ].map(([label, value]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>{label}</span>
              <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>{value}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 20 }}>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#6EE7B7', textAlign: 'center' }}>
            📲 After payment, you'll receive WhatsApp/Email with class joining link and schedule details.
          </p>
        </div>

        <a
          href={`https://wa.me/918123456789?text=Hi! I want to enroll in ${encodeURIComponent(course.title)} for ₹${course.price}. Please share payment details.`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block', width: '100%', textAlign: 'center',
            background: '#25D366', color: 'white', textDecoration: 'none',
            padding: '14px', borderRadius: 12, fontSize: '1rem',
            fontWeight: 700, fontFamily: "'Outfit', sans-serif",
            boxShadow: '0 6px 24px rgba(37,211,102,0.3)',
            marginBottom: 10,
          }}
        >
          💬 Enroll via WhatsApp
        </a>
        <button
          onClick={onClose}
          style={{
            width: '100%', background: 'transparent', color: 'rgba(255,255,255,0.4)',
            border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer',
            padding: '12px', borderRadius: 12, fontSize: '0.9rem',
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default function Courses() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? COURSES : COURSES.filter(c => c.id === filter);

  return (
    <div style={{ minHeight: '100vh', background: '#060B18', fontFamily: "'Outfit', sans-serif" }}>
      <PublicHeader />

      {/* ═══ HERO ════════════════════════════════════════ */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(60px,10vw,100px) 20px clamp(48px,8vw,80px)', textAlign: 'center' }}>
        {/* Background orbs */}
        <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, left: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 860, margin: '0 auto' }}>
          {/* Live badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(16,185,129,0.15)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(16,185,129,0.3)', borderRadius: 99,
            padding: '6px 18px', marginBottom: 28,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981', display: 'block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#6EE7B7', letterSpacing: '0.04em' }}>
              LIVE ONLINE CLASSES · ALL INDIA · ENROLL NOW
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            fontWeight: 900, color: 'white', lineHeight: 1.1,
            letterSpacing: '-0.03em', marginBottom: 20,
          }}>
            Learn Skills That{' '}
            <span style={{
              background: 'linear-gradient(135deg, #818CF8 0%, #C084FC 50%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Get You Hired
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: 40, maxWidth: 640, margin: '0 auto 40px' }}>
            Expert-led live courses for every student in India. Attend night-time live sessions or watch recordings anytime. Certificate on completion. Starting at just ₹499.
          </p>

          {/* Stats bar */}
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
            {[
              { v: '10,000+', l: 'Students Enrolled' },
              { v: '5', l: 'Live Courses' },
              { v: '₹499', l: 'Starting Price' },
              { v: '4.9★', l: 'Avg. Rating' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.4rem', fontWeight: 900, color: 'white' }}>{s.v}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* How it works strip */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['🌙 Live night classes', '📹 Recordings anytime', '📜 Certificate', '💬 Doubt support', '🇮🇳 Pan-India access'].map(t => (
              <span key={t} style={{
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 99, padding: '6px 14px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COURSES GRID ════════════════════════════════ */}
      <section style={{ maxWidth: 1260, margin: '0 auto', padding: '0 20px clamp(60px,10vw,100px)' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 800, color: 'white', margin: '0 0 8px' }}>
            Our Courses
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '1rem', margin: 0 }}>
            Pick a course, enroll instantly, start learning tonight.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {COURSES.map(course => (
            <CourseCard key={course.id} course={course} onEnroll={setSelectedCourse} />
          ))}
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══════════════════════════════ */}
      <section style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: 'clamp(48px,8vw,80px) 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 800, color: 'white', marginBottom: 48 }}>
            Why Students Choose Campus Connect Courses
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {[
              { emoji: '🌙', title: 'Night-time Live Classes', desc: 'Classes scheduled after college hours so you never miss a lecture.' },
              { emoji: '📹', title: 'Watch Anytime', desc: 'All sessions recorded and available 24/7 for revision.' },
              { emoji: '🇮🇳', title: 'Pan-India Access', desc: 'Open to all students across India, from any college or university.' },
              { emoji: '💰', title: 'Affordable Pricing', desc: 'Industry-level training at prices every student can afford — from ₹499.' },
              { emoji: '📜', title: 'Verified Certificate', desc: 'Share your certificate on LinkedIn and boost your profile.' },
              { emoji: '💬', title: '24/7 Doubt Support', desc: 'Ask doubts anytime in our community group and get answers from mentors.' },
            ].map(f => (
              <div key={f.title} style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16, padding: '24px 20px', textAlign: 'center',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{f.emoji}</div>
                <h4 style={{ color: 'white', fontWeight: 700, margin: '0 0 8px', fontSize: '0.95rem' }}>{f.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ══════════════════════════════════ */}
      <section style={{ padding: 'clamp(48px,8vw,80px) 20px', textAlign: 'center' }}>
        <div style={{
          maxWidth: 700, margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(139,92,246,0.2))',
          border: '1px solid rgba(99,102,241,0.3)', borderRadius: 24, padding: 'clamp(32px,6vw,56px)',
        }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', fontWeight: 800, color: 'white', marginBottom: 14 }}>
            Don't wait — classes fill up fast!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1rem', marginBottom: 32 }}>
            Seats are limited for live sessions. Secure your spot today and start learning this week.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                color: 'white', border: 'none', cursor: 'pointer',
                padding: '14px 32px', borderRadius: 12, fontSize: '1rem',
                fontWeight: 700, fontFamily: "'Outfit',sans-serif",
                boxShadow: '0 8px 32px rgba(79,70,229,0.4)',
              }}
            >
              Browse All Courses ↑
            </button>
            <button
              onClick={() => navigate('/register')}
              style={{
                background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.85)',
                border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer',
                padding: '14px 32px', borderRadius: 12, fontSize: '1rem',
                fontWeight: 600, fontFamily: "'Outfit',sans-serif",
              }}
            >
              Create Free Account
            </button>
          </div>
        </div>
      </section>

      <PublicFooter />

      {/* Enroll Modal */}
      <EnrollModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Outfit:wght@400;500;600;700;800&display=swap');
        @keyframes pulse {
          0%, 100% { opacity:1; transform:scale(1); }
          50% { opacity:0.6; transform:scale(0.85); }
        }
        @keyframes modalPop {
          from { opacity:0; transform:scale(0.92) translateY(20px); }
          to { opacity:1; transform:scale(1) translateY(0); }
        }
        .course-card { cursor: default; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
