import React from 'react';
import { Clock, Flame, Award, Heart, Share2, Sparkles, Star } from 'lucide-react';
import { RecipeData } from '../types';

interface RecipeHeaderProps {
  recipe: RecipeData;
}

export const RecipeHeader: React.FC<RecipeHeaderProps> = ({ recipe }) => {
  return (
    <div className="relative w-full bg-[#FDFBF7]" id="recipe-header-container">
      {/* Hero Image Section */}
      <div className="relative h-64 md:h-96 w-full overflow-hidden" id="hero-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=1200"
          alt={recipe.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
          id="hero-img"
        />
        {/* Soft elegant gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Editorial Tags on image float */}
        <div className="absolute top-4 left-4 flex gap-2 flex-wrap" id="header-badges">
          <span className="bg-[#D97706] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md flex items-center gap-1 uppercase tracking-wider backdrop-blur-sm bg-opacity-95">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Receta de Oro
          </span>
          <span className="bg-white/90 text-amber-900 text-xs font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {recipe.rating}
          </span>
        </div>

        {/* Action icons on image float */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            className="p-2.5 rounded-full bg-white/95 text-amber-900 shadow-md hover:bg-[#EA580C] hover:text-white transition-colors duration-200"
            id="favorite-btn"
            aria-label="Guardar receta"
          >
            <Heart className="w-4 h-4 fill-current" />
          </button>
          <button 
            className="p-2.5 rounded-full bg-white/95 text-amber-900 shadow-md hover:bg-[#EA580C] hover:text-white transition-colors duration-200"
            id="share-btn"
            aria-label="Compartir"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Title Overlay for small viewports & category */}
        <div className="absolute bottom-4 left-4 right-4 text-white md:hidden">
          <p className="text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">SUSCRIPCIÓN EXCLUSIVA</p>
          <h1 className="text-2xl font-serif font-bold tracking-tight text-white shadow-sm leading-tight leading-none mb-1">
            {recipe.title}
          </h1>
        </div>
      </div>

      {/* Main Stats Block & Desktop Title Info */}
      <div className="max-w-3xl mx-auto px-4 pt-6 pb-4" id="header-stats-section">
        {/* Desktop-only Title Header */}
        <div className="hidden md:block mb-4" id="desktop-title-block">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[#EA580C] text-xs font-extrabold tracking-widest uppercase">REPOSTERÍA DE ALTO NIVEL</span>
            <span className="h-1 w-1 rounded-full bg-[#EA580C]"></span>
            <span className="text-amber-800 text-xs font-bold">Premium Club #CrumblCookie</span>
          </div>
          <h1 className="text-4xl font-serif font-black text-amber-950 tracking-tight leading-none mb-3">
            {recipe.title}
          </h1>
          <p className="text-amber-900/80 leading-relaxed text-sm md:text-base font-normal">
            {recipe.description}
          </p>
        </div>

        {/* Mobile-only Description */}
        <div className="md:hidden mb-4" id="mobile-desc-block">
          <p className="text-amber-950/80 text-sm leading-relaxed">
            {recipe.description}
          </p>
        </div>

        {/* Stat Cards - Bento Styled */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#EFEBE4]" id="bento-quick-info">
          
          <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-[#F3EFE9]" id="stat-prep">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-700">
              <Clock className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="text-[10px] text-amber-800/60 font-semibold uppercase tracking-wider">Preparación</p>
              <p className="text-sm font-bold text-amber-950">{recipe.prepTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-[#F3EFE9]" id="stat-bake">
            <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-[10px] text-orange-850/60 font-semibold uppercase tracking-wider">Horneado</p>
              <p className="text-sm font-bold text-amber-950">{recipe.bakeTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-[#F3EFE9]" id="stat-difficulty">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-700">
              <Award className="w-5 h-5 text-[#D97706]" />
            </div>
            <div>
              <p className="text-[10px] text-amber-800/60 font-semibold uppercase tracking-wider">Dificultad</p>
              <p className="text-sm font-bold text-amber-950">{recipe.difficulty}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 bg-white rounded-xl border border-[#F3EFE9]" id="stat-calories">
            <div className="p-2 bg-[#FAF7F2] rounded-lg text-amber-800">
              <Flame className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <p className="text-[10px] text-amber-800/60 font-semibold uppercase tracking-wider">Por Galleta</p>
              <p className="text-xs font-bold text-amber-950">{recipe.caloriesPerCookie} kcal</p>
            </div>
          </div>

        </div>

        {/* Masterclass Badge */}
        <div className="flex items-center gap-2 mt-4 px-3 py-2 bg-amber-50/70 border border-amber-200/50 rounded-xl" id="masterclass-badge">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-505 bg-emerald-600 animate-pulse"></span>
          <p className="text-xs text-amber-900 font-medium">
            <strong className="font-bold">Suscripción Activa:</strong> Acceso ilimitado a calibradores, soporte técnico de repostería y la comunidad secreta.
          </p>
        </div>
      </div>
    </div>
  );
};
