import React, { useState } from 'react';

const CATEGORIES = [
  { id: 'salud', name: 'Salud', emoji: '💪', color: '#00ff88', description: 'Bienestar físico y mental' },
  { id: 'profesion', name: 'Profesión', emoji: '🚀', color: '#ff6b35', description: 'Metas laborales y carrera' },
  { id: 'familia', name: 'Familia', emoji: '👨‍👩‍👧‍👦', color: '#ff85a1', description: 'Vínculos y momentos' },
  { id: 'viajes', name: 'Viajes', emoji: '🌍', color: '#4ecdc4', description: 'Destinos y aventuras' },
  { id: 'hobbies', name: 'Hobbies', emoji: '🎨', color: '#ffe66d', description: 'Pasiones y pasatiempos' },
  { id: 'conocimientos', name: 'Conocimientos', emoji: '📚', color: '#a855f7', description: 'Aprendizaje y crecimiento' },
  { id: 'finanzas', name: 'Finanzas', emoji: '💰', color: '#22c55e', description: 'Estabilidad económica' },
  { id: 'amor', name: 'Amor', emoji: '❤️', color: '#ef4444', description: 'Relaciones y conexiones' },
];

const GOALS = {
  salud: [
    { id: 's1', icon: '🏃', label: 'Correr más' },
    { id: 's2', icon: '🧘', label: 'Meditar diario' },
    { id: 's3', icon: '💤', label: 'Dormir 8 horas' },
    { id: 's4', icon: '🥗', label: 'Comer saludable' },
    { id: 's5', icon: '🏋️', label: 'Ir al gimnasio' },
    { id: 's6', icon: '🚴', label: 'Andar en bici' },
    { id: 's7', icon: '🧠', label: 'Salud mental' },
    { id: 's8', icon: '💧', label: 'Tomar más agua' },
    { id: 's9', icon: '🚭', label: 'Dejar vicios' },
    { id: 's10', icon: '⚖️', label: 'Peso saludable' },
  ],
  profesion: [
    { id: 'p1', icon: '🎯', label: 'Liderar proyecto' },
    { id: 'p2', icon: '🏆', label: 'Reconocimiento' },
    { id: 'p3', icon: '🤝', label: 'Colaborar más' },
    { id: 'p4', icon: '📊', label: 'Mejorar métricas' },
    { id: 'p5', icon: '🎤', label: 'Dar charlas internas' },
    { id: 'p6', icon: '✨', label: 'Work-life balance' },
    { id: 'p7', icon: '🚀', label: 'Proponer ideas nuevas' },
    { id: 'p8', icon: '📚', label: 'Mentoría' },
    { id: 'p9', icon: '💡', label: 'Innovar procesos' },
    { id: 'p10', icon: '🎯', label: 'Cumplir objetivos' },
  ],
  familia: [
    { id: 'f1', icon: '👶', label: 'Tener hijos' },
    { id: 'f2', icon: '🏠', label: 'Mudarse juntos' },
    { id: 'f3', icon: '🎉', label: 'Reuniones familiares' },
    { id: 'f4', icon: '📞', label: 'Llamar más seguido' },
    { id: 'f5', icon: '🎁', label: 'Sorpresas especiales' },
    { id: 'f6', icon: '🍽️', label: 'Cenas familiares' },
    { id: 'f7', icon: '📸', label: 'Crear memorias' },
    { id: 'f8', icon: '🐕', label: 'Mascota' },
    { id: 'f9', icon: '👴', label: 'Tiempo con abuelos' },
    { id: 'f10', icon: '💕', label: 'Fortalecer vínculos' },
  ],
  viajes: [
    { id: 'v1', icon: '✈️', label: 'Salir del país' },
    { id: 'v2', icon: '🏝️', label: 'Playa paradisíaca' },
    { id: 'v3', icon: '🗻', label: 'Montañas' },
    { id: 'v4', icon: '🎢', label: 'Parques temáticos' },
    { id: 'v5', icon: '🏕️', label: 'Camping' },
    { id: 'v6', icon: '🌆', label: 'Ciudad nueva' },
    { id: 'v7', icon: '🚗', label: 'Road trip' },
    { id: 'v8', icon: '🏛️', label: 'Turismo cultural' },
    { id: 'v9', icon: '🌊', label: 'Deportes acuáticos' },
    { id: 'v10', icon: '🌎', label: '3 destinos nuevos' },
  ],
  hobbies: [
    { id: 'h1', icon: '🎸', label: 'Tocar instrumento' },
    { id: 'h2', icon: '📷', label: 'Fotografía' },
    { id: 'h3', icon: '🎮', label: 'Gaming' },
    { id: 'h4', icon: '🎨', label: 'Pintar/Dibujar' },
    { id: 'h5', icon: '📖', label: 'Leer 20 libros' },
    { id: 'h6', icon: '🍳', label: 'Cocinar' },
    { id: 'h7', icon: '🪴', label: 'Jardinería' },
    { id: 'h8', icon: '✍️', label: 'Escribir' },
    { id: 'h9', icon: '🎬', label: 'Crear contenido' },
    { id: 'h10', icon: '🧩', label: 'Puzzles/Juegos' },
  ],
  conocimientos: [
    { id: 'c1', icon: '💻', label: 'Nuevo lenguaje prog.' },
    { id: 'c2', icon: '🗣️', label: 'Aprender idioma' },
    { id: 'c3', icon: '🎓', label: 'Certificación' },
    { id: 'c4', icon: '📚', label: 'Maestría/Diplomado' },
    { id: 'c5', icon: '🤖', label: 'IA/ML' },
    { id: 'c6', icon: '☁️', label: 'Cloud computing' },
    { id: 'c7', icon: '📱', label: 'Desarrollo móvil' },
    { id: 'c8', icon: '🎨', label: 'Diseño UX/UI' },
    { id: 'c9', icon: '📊', label: 'Data Science' },
    { id: 'c10', icon: '🔐', label: 'Ciberseguridad' },
  ],
  finanzas: [
    { id: 'fi1', icon: '🏦', label: 'Fondo emergencia' },
    { id: 'fi2', icon: '📈', label: 'Invertir' },
    { id: 'fi3', icon: '🏠', label: 'Comprar casa' },
    { id: 'fi4', icon: '🚗', label: 'Comprar auto' },
    { id: 'fi5', icon: '💳', label: 'Salir de deudas' },
    { id: 'fi6', icon: '💵', label: 'Ahorrar 20%' },
    { id: 'fi7', icon: '📱', label: 'Ingresos pasivos' },
    { id: 'fi8', icon: '🎯', label: 'Presupuesto mensual' },
    { id: 'fi9', icon: '💎', label: 'Cripto' },
    { id: 'fi10', icon: '🎓', label: 'Educación financiera' },
  ],
  amor: [
    { id: 'a1', icon: '💍', label: 'Compromiso' },
    { id: 'a2', icon: '💑', label: 'Encontrar pareja' },
    { id: 'a3', icon: '💐', label: 'Más romance' },
    { id: 'a4', icon: '🌹', label: 'Citas sorpresa' },
    { id: 'a5', icon: '💬', label: 'Mejor comunicación' },
    { id: 'a6', icon: '🤗', label: 'Amor propio' },
    { id: 'a7', icon: '👫', label: 'Tiempo de calidad' },
    { id: 'a8', icon: '🎭', label: 'Nuevas experiencias' },
    { id: 'a9', icon: '📝', label: 'Terapia de pareja' },
    { id: 'a10', icon: '🌅', label: 'Viaje romántico' },
  ],
};

const AVATARS = [
  { id: 'a1', emoji: '👨‍🚀', name: '' },
  { id: 'a2', emoji: '👩‍🚀', name: '' },
  { id: 'a3', emoji: '👽', name: '' },
  { id: 'a4', emoji: '🚀', name: '' },
  { id: 'a5', emoji: '🛸', name: '' },
  { id: 'a6', emoji: '🪐', name: '' },
  { id: 'a7', emoji: '⭐', name: '' },
  { id: 'a8', emoji: '🌙', name: '' },
  { id: 'a9', emoji: '☄️', name: '' },
  { id: 'a10', emoji: '🌌', name: '' },
  { id: 'a11', emoji: '✨', name: '' },
];

// Floating stars background component
const StarField = () => {
  const stars = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 3,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <div className="star-field">
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

// Welcome Screen Component
const WelcomeScreen = ({ onStart }) => {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  const canContinue = name.trim() && selectedAvatar;

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="logo-container">
          <span className="logo-icon">🌌</span>
          <h1 className="main-title">VISION BOARD</h1>
          <h2 className="sub-title">GALAXIA OMT 2026</h2>
          <p className="tagline">OMTPeople: Despega hacia tus metas este año</p>
          <p className="company-brand">Open My Tab</p>
        </div>

        <div className="input-section">
          <label className="input-label">¿Cómo te llamas, habitante de la Galaxia OMT?</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre..."
            className="name-input"
            maxLength={30}
          />
        </div>

        <div className="avatar-section">
          <label className="input-label">Elige tu avatar espacial</label>
          <div className="avatar-grid">
            {AVATARS.map(avatar => (
              <button
                key={avatar.id}
                className={`avatar-btn ${selectedAvatar?.id === avatar.id ? 'selected' : ''}`}
                onClick={() => setSelectedAvatar(avatar)}
              >
                <span className="avatar-emoji">{avatar.emoji}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          className={`launch-btn ${canContinue ? 'ready' : 'disabled'}`}
          onClick={() => canContinue && onStart({ name: name.trim(), avatar: selectedAvatar })}
          disabled={!canContinue}
        >
          <span className="btn-icon">🚀</span>
          <span className="btn-text">INICIAR MISIÓN</span>
        </button>
      </div>
    </div>
  );
};

// Category Selection Screen
const CategoryScreen = ({ user, selections, onUpdateSelections, onComplete }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [localSelections, setLocalSelections] = useState(selections);

  const toggleGoal = (categoryId, goal) => {
    setLocalSelections(prev => {
      const categorySelections = prev[categoryId] || [];
      const exists = categorySelections.find(g => g.id === goal.id);
      
      if (exists) {
        return {
          ...prev,
          [categoryId]: categorySelections.filter(g => g.id !== goal.id)
        };
      } else {
        if (categorySelections.length >= 3) return prev;
        return {
          ...prev,
          [categoryId]: [...categorySelections, goal]
        };
      }
    });
  };

  const handleSaveCategory = () => {
    onUpdateSelections(localSelections);
    setActiveCategory(null);
  };

  const getTotalSelections = () => {
    return Object.values(localSelections).flat().length;
  };

  const canComplete = getTotalSelections() >= 8;

  if (activeCategory) {
    const category = CATEGORIES.find(c => c.id === activeCategory);
    const goals = GOALS[activeCategory];
    const selected = localSelections[activeCategory] || [];

    return (
      <div className="category-detail-screen" style={{ '--category-color': category.color }}>
        <div className="category-header">
          <button className="back-btn" onClick={handleSaveCategory}>
            ← Volver
          </button>
          <div className="category-title-area">
            <span className="category-big-emoji">{category.emoji}</span>
            <h2>{category.name}</h2>
            <p className="category-desc">{category.description}</p>
            <p className="selection-hint">Selecciona hasta 3 metas ({selected.length}/3)</p>
          </div>
        </div>

        <div className="goals-grid">
          {goals.map(goal => {
            const isSelected = selected.find(g => g.id === goal.id);
            return (
              <button
                key={goal.id}
                className={`goal-card ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleGoal(activeCategory, goal)}
                disabled={!isSelected && selected.length >= 3}
              >
                <span className="goal-icon">{goal.icon}</span>
                <span className="goal-label">{goal.label}</span>
                {isSelected && <span className="check-mark">✓</span>}
              </button>
            );
          })}
        </div>

        <button className="save-category-btn" onClick={handleSaveCategory}>
          Guardar y continuar
        </button>
      </div>
    );
  }

  return (
    <div className="category-screen">
      <div className="user-header">
        <span className="user-avatar">{user.avatar.emoji}</span>
        <div className="user-info">
          <span className="welcome-text">Bienvenido/a,</span>
          <span className="user-name">{user.name}</span>
        </div>
      </div>

      <div className="instructions">
        <h2>🌌 Explora la Galaxia OMT</h2>
        <p>Selecciona cada categoría y elige tus metas para 2026</p>
        <p className="progress-text">Metas seleccionadas: {getTotalSelections()} (mínimo 8)</p>
      </div>

      <div className="constellation-grid">
        {CATEGORIES.map((category, index) => {
          const categorySelections = localSelections[category.id] || [];
          const hasSelections = categorySelections.length > 0;
          
          return (
            <button
              key={category.id}
              className={`constellation-card ${hasSelections ? 'has-selections' : ''}`}
              style={{ 
                '--category-color': category.color,
                animationDelay: `${index * 0.1}s`
              }}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="constellation-glow" />
              <span className="constellation-emoji">{category.emoji}</span>
              <span className="constellation-name">{category.name}</span>
              {hasSelections && (
                <span className="selection-badge">{categorySelections.length}</span>
              )}
            </button>
          );
        })}
      </div>

      <button
        className={`complete-btn ${canComplete ? 'ready' : 'disabled'}`}
        onClick={() => canComplete && onComplete(localSelections)}
        disabled={!canComplete}
      >
        <span className="btn-icon">✨</span>
        <span className="btn-text">GENERAR MI VISION BOARD</span>
      </button>
    </div>
  );
};

// Final Vision Board Component
const VisionBoardResult = ({ user, selections, onRestart }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const allGoals = CATEGORIES.map(cat => ({
    ...cat,
    goals: selections[cat.id] || []
  })).filter(cat => cat.goals.length > 0);

  const generateAndDownloadJPG = () => {
    setIsGenerating(true);
    setErrorMsg('');
    
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        throw new Error('No se pudo crear el contexto del canvas');
      }
      
      const width = 1200;
      const height = 1600;
      canvas.width = width;
      canvas.height = height;
      
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#0a0a1a');
      gradient.addColorStop(0.5, '#1a1a3e');
      gradient.addColorStop(1, '#0d0d2b');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      
      // Draw stars
      for (let i = 0; i < 150; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = Math.random() * 2 + 0.5;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.6 + 0.2})`;
        ctx.fill();
      }
      
      // Header background
      ctx.fillStyle = 'rgba(30, 30, 60, 0.8)';
      ctx.fillRect(40, 30, width - 80, 160);
      
      // User info
      ctx.font = '14px Arial, sans-serif';
      ctx.fillStyle = '#888888';
      ctx.fillText('OMTPeople', 70, 70);
      
      ctx.font = 'bold 32px Arial, sans-serif';
      ctx.fillStyle = '#00d4ff';
      ctx.fillText(`${user.avatar.emoji} ${user.name}`, 70, 115);
      
      // Title - centered
      ctx.font = 'bold 42px Arial, sans-serif';
      ctx.fillStyle = '#a855f7';
      ctx.textAlign = 'center';
      ctx.fillText('VISION BOARD 2026', width / 2, 85);
      
      ctx.font = '18px Arial, sans-serif';
      ctx.fillStyle = '#888888';
      ctx.fillText('Mi mapa estelar en la Galaxia OMT', width / 2, 125);
      
      ctx.font = 'bold 16px Arial, sans-serif';
      ctx.fillStyle = '#00d4ff';
      ctx.fillText('Open My Tab', width / 2, 155);
      
      ctx.textAlign = 'left';
      
      // Categories grid
      const cols = 2;
      const cardWidth = (width - 100) / cols;
      const cardHeight = 200;
      const startY = 220;
      const gap = 20;
      
      allGoals.forEach((category, index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        const x = 40 + col * (cardWidth + gap);
        const y = startY + row * (cardHeight + gap);
        
        // Card background
        ctx.fillStyle = 'rgba(30, 30, 60, 0.6)';
        ctx.fillRect(x, y, cardWidth, cardHeight);
        
        // Card border
        ctx.strokeStyle = category.color;
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cardWidth, cardHeight);
        
        // Category header
        ctx.font = 'bold 22px Arial, sans-serif';
        ctx.fillStyle = category.color;
        ctx.fillText(`${category.emoji} ${category.name.toUpperCase()}`, x + 20, y + 40);
        
        // Divider line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + 55);
        ctx.lineTo(x + cardWidth - 20, y + 55);
        ctx.stroke();
        
        // Goals
        category.goals.forEach((goal, gi) => {
          const goalY = y + 85 + gi * 45;
          
          // Goal background
          ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.fillRect(x + 15, goalY - 12, cardWidth - 30, 38);
          
          // Goal text
          ctx.font = '18px Arial, sans-serif';
          ctx.fillStyle = '#dddddd';
          ctx.fillText(`${goal.icon} ${goal.label}`, x + 30, goalY + 10);
        });
      });
      
      // Footer
      const footerY = height - 130;
      ctx.strokeStyle = '#444';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(40, footerY);
      ctx.lineTo(width - 40, footerY);
      ctx.stroke();
      
      ctx.textAlign = 'center';
      
      ctx.font = '20px Arial, sans-serif';
      ctx.fillStyle = '#888888';
      ctx.fillText('"El universo conspira a favor de quienes persiguen sus sueños"', width / 2, footerY + 40);
      
      ctx.font = 'bold 22px Arial, sans-serif';
      ctx.fillStyle = '#a855f7';
      ctx.fillText('Galaxia OMT 2026 - Open My Tab', width / 2, footerY + 80);
      
      ctx.font = '16px Arial, sans-serif';
      ctx.fillStyle = '#00d4ff';
      ctx.fillText('OMTPeople', width / 2, footerY + 110);
      
      // Convert to JPG and download
      const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.download = `vision-board-2026-${user.name.replace(/\s+/g, '-')}.jpg`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsGenerating(false);
    } catch (error) {
      console.error('Error:', error);
      setErrorMsg(`Error: ${error.message}`);
      setIsGenerating(false);
    }
  };

  return (
    <div className="result-screen">
      <div className="result-actions-top">
        <button className="action-btn restart" onClick={onRestart}>
          🔄 Crear otro
        </button>
        <button 
          className="action-btn download" 
          onClick={generateAndDownloadJPG}
          disabled={isGenerating}
        >
          {isGenerating ? '⏳ Generando...' : '📥 Descargar JPG'}
        </button>
      </div>

      {errorMsg && (
        <div style={{ 
          background: 'rgba(255,0,0,0.2)', 
          border: '1px solid red', 
          padding: '10px', 
          margin: '10px auto',
          maxWidth: '500px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          {errorMsg}
        </div>
      )}

      <div className="vision-board-container">
        <div className="board-header">
          <div className="board-user">
            <span className="board-avatar">{user.avatar.emoji}</span>
            <span className="board-name">{user.name}</span>
          </div>
          <div className="board-title">
            <span className="galaxy-icon">🌌</span>
            <h1>VISION BOARD 2026</h1>
            <p className="board-subtitle">Mi mapa estelar de metas</p>
          </div>
        </div>

        <div className="board-grid">
          {allGoals.map((category, idx) => (
            <div 
              key={category.id} 
              className="board-category"
              style={{ 
                '--category-color': category.color,
                animationDelay: `${idx * 0.15}s`
              }}
            >
              <div className="board-category-header">
                <span className="board-category-emoji">{category.emoji}</span>
                <span className="board-category-name">{category.name}</span>
              </div>
              <div className="board-goals">
                {category.goals.map(goal => (
                  <div key={goal.id} className="board-goal">
                    <span className="board-goal-icon">{goal.icon}</span>
                    <span className="board-goal-label">{goal.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="board-footer">
          <p className="motivational-text">
            "El universo conspira a favor de quienes persiguen sus sueños" ✨
          </p>
          <p className="company-text">🚀 Galaxia OMT 2026 • Open My Tab</p>
          <p className="omt-people">OMTPeople</p>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function VisionBoardGalaxy() {
  const [screen, setScreen] = useState('welcome');
  const [user, setUser] = useState(null);
  const [selections, setSelections] = useState({});

  const handleStart = (userData) => {
    setUser(userData);
    setScreen('categories');
  };

  const handleComplete = (finalSelections) => {
    setSelections(finalSelections);
    setScreen('result');
  };

  const handleRestart = () => {
    setUser(null);
    setSelections({});
    setScreen('welcome');
  };

  return (
    <div className="app-container">
      <StarField />
      
      {screen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}
      
      {screen === 'categories' && (
        <CategoryScreen
          user={user}
          selections={selections}
          onUpdateSelections={setSelections}
          onComplete={handleComplete}
        />
      )}
      
      {screen === 'result' && (
        <VisionBoardResult
          user={user}
          selections={selections}
          onRestart={handleRestart}
        />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Grotesk:wght@300;400;500;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #0d0d2b 100%);
          font-family: 'Space Grotesk', sans-serif;
          color: #fff;
          position: relative;
          overflow-x: hidden;
        }

        .star-field {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        .star {
          position: absolute;
          background: #fff;
          border-radius: 50%;
          animation: twinkle ease-in-out infinite;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        /* Welcome Screen */
        .welcome-screen {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          z-index: 1;
        }

        .welcome-content {
          max-width: 500px;
          width: 100%;
          text-align: center;
        }

        .logo-container {
          margin-bottom: 40px;
        }

        .logo-icon {
          font-size: 80px;
          display: block;
          margin-bottom: 20px;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .main-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 2.5rem;
          font-weight: 900;
          background: linear-gradient(90deg, #00d4ff, #a855f7, #ff6b35);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 4px;
        }

        .sub-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.5rem;
          color: #a855f7;
          margin-top: 8px;
          letter-spacing: 8px;
        }

        .tagline {
          color: #888;
          margin-top: 12px;
          font-size: 1rem;
        }

        .company-brand {
          color: #00d4ff;
          font-size: 1.2rem;
          font-weight: 700;
          margin-top: 8px;
          letter-spacing: 2px;
        }

        .input-section {
          margin-bottom: 30px;
        }

        .input-label {
          display: block;
          color: #00d4ff;
          font-size: 0.9rem;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .name-input {
          width: 100%;
          padding: 16px 24px;
          font-size: 1.1rem;
          border: 2px solid #333;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          color: #fff;
          font-family: inherit;
          transition: all 0.3s;
          text-align: center;
        }

        .name-input:focus {
          outline: none;
          border-color: #a855f7;
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
        }

        .name-input::placeholder {
          color: #555;
        }

        .avatar-section {
          margin-bottom: 40px;
        }

        .avatar-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-top: 16px;
        }

        .avatar-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 8px;
          background: rgba(255,255,255,0.05);
          border: 2px solid #333;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .avatar-btn:hover {
          border-color: #555;
          transform: translateY(-2px);
        }

        .avatar-btn.selected {
          border-color: #a855f7;
          background: rgba(168, 85, 247, 0.2);
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
        }

        .avatar-emoji {
          font-size: 2rem;
          margin-bottom: 8px;
        }

        .avatar-name {
          font-size: 0.7rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .launch-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          padding: 20px 40px;
          font-size: 1.1rem;
          font-weight: 700;
          font-family: 'Orbitron', sans-serif;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: uppercase;
          letter-spacing: 3px;
        }

        .launch-btn.ready {
          background: linear-gradient(90deg, #a855f7, #ff6b35);
          color: #fff;
          box-shadow: 0 10px 40px rgba(168, 85, 247, 0.4);
        }

        .launch-btn.ready:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 50px rgba(168, 85, 247, 0.5);
        }

        .launch-btn.disabled {
          background: #333;
          color: #666;
          cursor: not-allowed;
        }

        .btn-icon {
          font-size: 1.3rem;
        }

        /* Category Screen */
        .category-screen {
          min-height: 100vh;
          padding: 30px 20px;
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }

        .user-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 30px;
          padding: 16px 24px;
          background: rgba(255,255,255,0.05);
          border-radius: 16px;
          border: 1px solid #333;
        }

        .user-avatar {
          font-size: 2.5rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .welcome-text {
          font-size: 0.8rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .user-name {
          font-size: 1.4rem;
          font-weight: 700;
          color: #00d4ff;
        }

        .instructions {
          text-align: center;
          margin-bottom: 30px;
        }

        .instructions h2 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .instructions p {
          color: #888;
        }

        .progress-text {
          color: #a855f7 !important;
          font-weight: 600;
          margin-top: 8px !important;
        }

        .constellation-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 30px;
        }

        .constellation-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 24px 16px;
          background: rgba(255,255,255,0.03);
          border: 2px solid #333;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s;
          overflow: hidden;
          animation: fadeInUp 0.5s ease-out both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .constellation-card:hover {
          border-color: var(--category-color);
          transform: translateY(-4px);
        }

        .constellation-card.has-selections {
          border-color: var(--category-color);
          background: rgba(255,255,255,0.05);
        }

        .constellation-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100px;
          height: 100px;
          background: var(--category-color);
          opacity: 0.1;
          border-radius: 50%;
          filter: blur(30px);
          transform: translate(-50%, -50%);
          transition: all 0.3s;
        }

        .constellation-card:hover .constellation-glow {
          width: 150px;
          height: 150px;
          opacity: 0.2;
        }

        .constellation-emoji {
          font-size: 2.5rem;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }

        .constellation-name {
          font-weight: 600;
          font-size: 1rem;
          position: relative;
          z-index: 1;
        }

        .selection-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 28px;
          height: 28px;
          background: var(--category-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          font-weight: 700;
        }

        .complete-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          padding: 20px 40px;
          font-size: 1rem;
          font-weight: 700;
          font-family: 'Orbitron', sans-serif;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .complete-btn.ready {
          background: linear-gradient(90deg, #00d4ff, #a855f7);
          color: #fff;
          box-shadow: 0 10px 40px rgba(0, 212, 255, 0.3);
        }

        .complete-btn.ready:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 50px rgba(0, 212, 255, 0.4);
        }

        .complete-btn.disabled {
          background: #333;
          color: #666;
          cursor: not-allowed;
        }

        /* Category Detail Screen */
        .category-detail-screen {
          min-height: 100vh;
          padding: 20px;
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
        }

        .category-header {
          margin-bottom: 30px;
        }

        .back-btn {
          background: rgba(255,255,255,0.1);
          border: none;
          color: #fff;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.9rem;
          margin-bottom: 20px;
          transition: all 0.3s;
        }

        .back-btn:hover {
          background: rgba(255,255,255,0.2);
        }

        .category-title-area {
          text-align: center;
        }

        .category-big-emoji {
          font-size: 4rem;
          display: block;
          margin-bottom: 12px;
        }

        .category-title-area h2 {
          font-family: 'Orbitron', sans-serif;
          font-size: 2rem;
          color: var(--category-color);
          margin-bottom: 8px;
        }

        .category-desc {
          color: #888;
          margin-bottom: 8px;
        }

        .selection-hint {
          color: var(--category-color);
          font-weight: 600;
        }

        .goals-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 30px;
        }

        .goal-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 12px;
          background: rgba(255,255,255,0.03);
          border: 2px solid #333;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .goal-card:hover:not(:disabled) {
          border-color: #555;
          transform: translateY(-2px);
        }

        .goal-card.selected {
          border-color: var(--category-color);
          background: rgba(255,255,255,0.08);
          box-shadow: 0 0 20px rgba(255,255,255,0.1);
        }

        .goal-card:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .goal-icon {
          font-size: 2rem;
          margin-bottom: 8px;
        }

        .goal-label {
          font-size: 0.85rem;
          text-align: center;
          color: #ccc;
        }

        .check-mark {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          background: var(--category-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .save-category-btn {
          width: 100%;
          padding: 16px;
          background: var(--category-color);
          border: none;
          border-radius: 12px;
          color: #000;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
        }

        .save-category-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(255,255,255,0.2);
        }

        /* Result Screen */
        .result-screen {
          min-height: 100vh;
          padding: 20px;
          position: relative;
          z-index: 1;
        }

        .result-actions-top {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border: none;
          border-radius: 30px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .action-btn.restart {
          background: rgba(255,255,255,0.1);
          color: #fff;
        }

        .action-btn.download {
          background: linear-gradient(90deg, #00d4ff, #a855f7);
          color: #fff;
        }

        .action-btn:hover {
          transform: translateY(-2px);
        }

        .action-btn:disabled {
          opacity: 0.5;
          cursor: wait;
        }

        .vision-board-container {
          max-width: 900px;
          margin: 0 auto;
          background: linear-gradient(180deg, #0a0a1a 0%, #1a1a3e 100%);
          border-radius: 24px;
          padding: 40px 30px;
          border: 2px solid #333;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        }

        .board-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .board-user {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .board-avatar {
          font-size: 2.5rem;
        }

        .board-name {
          font-size: 1.2rem;
          font-weight: 700;
          color: #00d4ff;
        }

        .board-title {
          text-align: center;
          flex: 1;
        }

        .galaxy-icon {
          font-size: 2rem;
        }

        .board-title h1 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.8rem;
          background: linear-gradient(90deg, #00d4ff, #a855f7, #ff6b35);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 3px;
        }

        .board-subtitle {
          color: #888;
          font-size: 0.9rem;
          margin-top: 4px;
        }

        .board-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .board-category {
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--category-color);
          border-radius: 16px;
          padding: 20px;
          animation: fadeInUp 0.5s ease-out both;
        }

        .board-category-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .board-category-emoji {
          font-size: 1.5rem;
        }

        .board-category-name {
          font-weight: 700;
          color: var(--category-color);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.85rem;
        }

        .board-goals {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .board-goal {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          background: rgba(255,255,255,0.05);
          border-radius: 8px;
        }

        .board-goal-icon {
          font-size: 1.2rem;
        }

        .board-goal-label {
          font-size: 0.85rem;
          color: #ddd;
        }

        .board-footer {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid #333;
        }

        .motivational-text {
          font-style: italic;
          color: #888;
          font-size: 1rem;
          margin-bottom: 12px;
        }

        .company-text {
          color: #a855f7;
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 2px;
        }

        .omt-people {
          color: #00d4ff;
          font-size: 0.8rem;
          margin-top: 8px;
          letter-spacing: 3px;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .main-title {
            font-size: 1.8rem;
          }
          
          .sub-title {
            font-size: 1rem;
            letter-spacing: 4px;
          }
          
          .avatar-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
          }
          
          .avatar-btn {
            padding: 12px 4px;
          }
          
          .avatar-emoji {
            font-size: 1.5rem;
          }
          
          .constellation-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          
          .goals-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .board-header {
            flex-direction: column;
            text-align: center;
          }
          
          .board-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}