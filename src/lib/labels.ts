export const ageLabels: Record<string, string> = {
  puppy: "Cachorro",
  young: "Joven",
  adult: "Adulto",
  senior: "Anciano",
};

export const sizeLabels: Record<string, string> = {
  small: "Pequeño",
  medium: "Mediano",
  big: "Grande",
};

export const genderLabels: Record<string, string> = {
  male: "Macho",
  female: "Hembra",
  unknown: "Desconocido",
};

export const typeLabels: Record<string, string> = {
  dog: "Perro",
  cat: "Gato",
  other: "Otro",
};

export const newsTypeLabels: Record<string, string> = {
  none: "Sin tipo",
  urgente: "Urgente",
  perdido: "Perdido",
  encontrado: "Encontrado",
  adopcion: "Adopción",
  evento: "Evento",
  noticia: "Noticia",
  salud: "Salud",
};

export const normalizeNewsType = (type?: string | null): string => {
  const normalized = (type ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return normalized in newsTypeLabels ? normalized : "none";
};
