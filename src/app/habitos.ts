import { Injectable, signal } from '@angular/core';

export interface Habito {
    id: number;
    nome: string;
    impacto: number;
    concluido: boolean;

}

const CHAVE = 'habitos-sustentaveis';
const CHAVE_META = 'meta-semanal';


@Injectable({ providedIn: 'root' })
export class Habitos {
    
    habitos = signal<Habito[]>(this.carregar());
    meta = signal<number>(this.carregarMeta());
     

    adicionar(nome: string, impacto: number) {
        const novo: Habito = { id: Date.now(), nome, impacto, concluido: false };
        this.habitos.update(lista => [...lista, novo]);
        this.salvar();
    }

    concluir(id: number) {
        this.habitos.update(lista =>
            lista.map(h => h.id === id ? { ...h, concluido: !h.concluido } : h)
        );
        this.salvar();
    }

    remover(id: number) {
        this.habitos.update(lista => lista.filter(h => h.id !== id));
        this.salvar();
    }

    private salvar() {
        localStorage.setItem(CHAVE, JSON.stringify(this.habitos()));
    }

    private carregar(): Habito[] {
        const texto = localStorage.getItem(CHAVE);
        if (!texto) return [];
         try {
            return JSON.parse(texto);
         } catch {
            return [];
        }
    }

    definirMeta(valor:number | null) {
        this.meta.set(valor ?? 0);
        localStorage.setItem(CHAVE_META, String(this.meta()));
    }

    private carregarMeta(): number {
        const texto = localStorage.getItem(CHAVE_META);
        return texto ? Number(texto) : 0;
    }
}