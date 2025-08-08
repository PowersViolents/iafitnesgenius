import { render } from 'preact';
import { useState } from 'preact/hooks';

type Screen = 'Inicio' | 'Rutinas' | 'Ejercicios' | 'Perfil';

const HomeScreen = () => (
  <div class="screen">
    <div class="card">
      <h2>¡Hola, Atleta!</h2>
      <p>Listo para superar tus límites hoy. Recuerda que la constancia es la clave del éxito.</p>
    </div>
    <div class="card">
      <h2>Resumen del Día</h2>
       <div class="stat-grid">
        <div class="stat-item">
            <div class="value">350</div>
            <div class="label">Kcal Quemadas</div>
        </div>
        <div class="stat-item">
            <div class="value">45</div>
            <div class="label">Min. Actividad</div>
        </div>
        <div class="stat-item">
            <div class="value">2.1</div>
            <div class="label">Lts. Agua</div>
        </div>
      </div>
    </div>
    <div class="card">
      <h2>Rutina de Hoy: Tren Superior</h2>
      <p>Una sesión intensa para fortalecer pecho, espalda y brazos. ¡A por ello!</p>
      <a href="#" class="btn">Empezar Rutina</a>
    </div>
  </div>
);

const RoutinesScreen = () => (
  <div class="screen workout-list">
    <div class="card">
        <div class="card-content">
            <h3>Fuerza Total - Semana 1</h3>
            <p>3 de 5 sesiones completadas</p>
        </div>
        <span class="material-symbols-outlined start-icon">play_circle</span>
    </div>
    <div class="card">
        <div class="card-content">
            <h3>Cardio Intenso HIIT</h3>
            <p>Ideal para quemar grasa</p>
        </div>
        <span class="material-symbols-outlined start-icon">play_circle</span>
    </div>
    <div class="card">
        <div class="card-content">
            <h3>Flexibilidad y Yoga</h3>
            <p>Recuperación y movilidad</p>
        </div>
        <span class="material-symbols-outlined start-icon">play_circle</span>
    </div>
    <div class="card">
        <div class="card-content">
            <h3>Reto de Abdominales: 30 Días</h3>
            <p>Día 12: Planchas y crunches</p>
        </div>
        <span class="material-symbols-outlined start-icon">play_circle</span>
    </div>
  </div>
);

const ExercisesScreen = () => (
  <div class="screen">
    <div class="card">
        <h2>Catálogo de Ejercicios</h2>
        <div class="exercise-item">
            <span class="material-symbols-outlined icon">fitness_center</span>
            <div class="info">
                <h3>Press de Banca</h3>
                <p>Pecho, Hombros, Tríceps</p>
            </div>
        </div>
         <div class="exercise-item">
            <span class="material-symbols-outlined icon">directions_run</span>
            <div class="info">
                <h3>Sentadillas</h3>
                <p>Piernas, Glúteos</p>
            </div>
        </div>
         <div class="exercise-item">
            <span class="material-symbols-outlined icon">expand_less</span>
            <div class="info">
                <h3>Dominadas</h3>
                <p>Espalda, Bíceps</p>
            </div>
        </div>
        <div class="exercise-item">
            <span class="material-symbols-outlined icon">weight</span>
            <div class="info">
                <h3>Peso Muerto</h3>
                <p>Espalda, Piernas, Core</p>
            </div>
        </div>
    </div>
  </div>
);

const ProfileScreen = () => (
    <div class="screen">
        <div class="profile-header">
            <div class="avatar">A</div>
            <h2>Alex Pro</h2>
            <p class="text-secondary">Miembro desde 2024</p>
        </div>
        <div class="card">
             <h2>Mis Estadísticas</h2>
            <div class="stat-grid">
                <div class="stat-item">
                    <div class="value">75 kg</div>
                    <div class="label">Peso Actual</div>
                </div>
                <div class="stat-item">
                    <div class="value">18%</div>
                    <div class="label">Grasa Corporal</div>
                </div>
            </div>
        </div>
        <div class="card">
            <h2>Configuración</h2>
            <p>Ajusta tus preferencias y notificaciones.</p>
             <a href="#" class="btn btn-secondary">Ir a Ajustes</a>
        </div>
    </div>
);


const App = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('Inicio');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'Inicio':
        return <HomeScreen />;
      case 'Rutinas':
        return <RoutinesScreen />;
      case 'Ejercicios':
        return <ExercisesScreen />;
      case 'Perfil':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const navItems: { name: Screen; icon: string }[] = [
    { name: 'Inicio', icon: 'home' },
    { name: 'Rutinas', icon: 'event_note' },
    { name: 'Ejercicios', icon: 'fitness_center' },
    { name: 'Perfil', icon: 'person' },
  ];

  return (
    <div class="app-container">
      <header class="header">
        <h1>IAGENTS-GiM-HOUSE PRO</h1>
      </header>
      <main class="content">
        {renderScreen()}
      </main>
      <nav class="bottom-nav">
        {navItems.map(item => (
            <button 
                key={item.name}
                class={`nav-item ${activeScreen === item.name ? 'active' : ''}`} 
                onClick={() => setActiveScreen(item.name)}
                aria-label={item.name}
                aria-current={activeScreen === item.name ? 'page' : undefined}
            >
                <span class="material-symbols-outlined">{item.icon}</span>
                <span>{item.name}</span>
            </button>
        ))}
      </nav>
    </div>
  );
};

render(<App />, document.getElementById('root'));
