export type DigimonSummary = {
  id: number,
  name: string,
  href: string,
  image: string
}

export type Digimon = {
  id: number;
  name: string;
  xAntibody: boolean;
  images: Image[];
  levels: Level[];
  types: Type[];
  attributes: Attribute[];
  fields: Field[];
  releaseDate: string;
  descriptions: Description[];
  skills: Skill[];
  priorEvolutions: Evolution[];
  nextEvolutions: Evolution[];
}

export type Image = {
  href: string;
  transparent: boolean;
}

export type Level = {
  id: number;
  level: string;
}

export type Type = {
  id: number;
  type: string;
}

export type Attribute = {
  id: number;
  attribute: string;
}

export type Field = {
  id: number;
  field: string;
  image: string;
}

export type Description = {
  origin: string;
  language: string;
  description: string;
}

export type Skill = {
  id: number;
  skill: string;
  translation: string;
  description: string;
}

export type Evolution = {
  id: number;
  digimon: string;
  condition: string;
  image: string;
  url: string;
}