import type { Lingua } from '../config/sito';

/** Props comuni a ogni vista, passate dal front controller. */
export interface PropsVista {
  lingua: Lingua;
  percorso: string;
  alternati: Partial<Record<Lingua, string>>;
}
